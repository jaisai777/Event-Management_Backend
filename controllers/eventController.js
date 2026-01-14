const Event = require("../models/Event");
const Club = require("../models/Club");
const Registration = require("../models/Registration");

exports.createEvent = async (req, res) => {
  try {
    const { title, eventDate, upcomingDescription, clubId } = req.body;

    // 1️⃣ Create event
    const event = await Event.create({
      title,
      eventDate,
      upcomingDescription,
      clubId,
      createdBy: req.user._id,
      status: "upcoming"
    });

    // 2️⃣ Increase totalEvents count in Club
    await Club.findByIdAndUpdate(clubId, {
      $inc: { totalEvents: 1 }
    });

    res.status(201).json({
      message: "Event created successfully",
      event
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;

    const event = await Event.findById(eventId);

    if (!event || event.status === "completed") {
      return res.status(400).json({ message: "Invalid event" });
    }

    await Registration.create({
      studentId: req.user._id,
      eventId
    });

    // Increase participant count
    event.participantsCount += 1;
    await event.save();

    res.json({ message: "Registered successfully" });
  } catch (error) {
    res.status(400).json({ message: "Already registered" });
  }
};


exports.completeEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    event.status = "completed";
    await event.save();

    res.json({ message: "Event marked as completed" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addEventSummary = async (req, res) => {
  try {
    const { completedDescription } = req.body;

    const event = await Event.findById(req.params.id);

    if (!event || event.status !== "completed") {
      return res.status(400).json({ message: "Event not completed yet" });
    }

    event.completedDescription = completedDescription;
    await event.save();

    res.json({ message: "Event summary added successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.uploadEventImages = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Restrict upload to completed events
    if (event.status !== "completed") {
      return res.status(400).json({
        message: "Images can be uploaded only for completed events"
      });
    }

    // Store image paths
    const imagePaths = req.files.map(file => `/uploads/${file.filename}`);

    event.images.push(...imagePaths);
    await event.save();

    res.json({
      message: "Images uploaded successfully",
      images: event.images
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getEventGallery = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json({
      eventId: event._id,
      images: event.images
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
