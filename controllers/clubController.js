const Club = require("../models/Club");
const Event = require("../models/Event");

exports.getAllClubs = async (req, res) => {
  try {
    const clubs = await Club.find({}); // only approved if you use approval flow
    res.json(clubs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createClub = async (req, res) => {
  try {
    const { name, startingDate, description, vision } = req.body;
    const clubExists = await Club.findOne({ name });
    if (clubExists) {
      return res.status(400).json({ message: "Club already exists" });
    }
    const club = await Club.create({
      name,
      startingDate,
      description,
      vision,
      createdBy: req.user._id
    });
    res.status(201).json({
      message: "Club created successfully",
      club
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateClub = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);

    if (!club) {
      return res.status(404).json({ message: "Club not found" });
    }
    club.description = req.body.description || club.description;
    club.vision = req.body.vision || club.vision;
    await club.save();

    res.json({
      message: "Club updated successfully",
      club
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getClubHistory = async (req, res) => {
  try {
    // 1️⃣ Get club ID from URL
    const clubId = req.params.id;

    // 2️⃣ Fetch club details
    const club = await Club.findById(clubId);

    if (!club) {
      return res.status(404).json({ message: "Club not found" });
    }
    // 3️⃣ Fetch upcoming events of this club
    const upcomingEvents = await Event.find({
      clubId: club._id,
      status: "upcoming"
    });
    // 4️⃣ Fetch completed events of this club
    const completedEvents = await Event.find({
      clubId: club._id,
      status: "completed"
    });
    // 5️⃣ Send combined response
    res.json({
      club,
      stats: {
        totalEvents: club.totalEvents,
        totalRegistrations: club.totalRegistrations
      },
      upcomingEvents,
      completedEvents
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
