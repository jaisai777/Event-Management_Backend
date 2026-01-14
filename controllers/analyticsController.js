const Club = require("../models/Club");
const Event = require("../models/Event");
const Registration = require("../models/Registration");

exports.getAnalytics = async (req, res) => {
  try {
    const totalClubs = await Club.countDocuments();
    const totalEvents = await Event.countDocuments();
    const totalRegistrations = await Registration.countDocuments();

    // Participation trend (month-wise)
    const participationTrends = await Registration.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    // Most active clubs
    const mostActiveClubs = await Club.find()
      .sort({ totalRegistrations: -1 })
      .limit(5)
      .select("name totalRegistrations");

    res.json({
      totalClubs,
      totalEvents,
      totalRegistrations,
      participationTrends,
      mostActiveClubs
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
