const express = require("express");
const router = express.Router();

const {
  createEvent,
  registerForEvent,
  completeEvent,
  addEventSummary,
  uploadEventImages,
  getEventGallery
} = require("../controllers/eventController");

const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");


// Create upcoming event (Club Admin only)
router.post(
  "/create",
  protect,
  authorize("club_admin", "super_admin"),
  createEvent
);
// Student event registration
router.post(
  "/register",
  protect,
  authorize("student"),
  registerForEvent
);
router.put(
  "/:id/complete",
  protect,
  authorize("club_admin", "super_admin"),
  completeEvent
);
router.put(
  "/:id/summary",
  protect,
  authorize("club_admin", "super_admin"),
  addEventSummary
);

router.post(
  "/:id/images",
  protect,
  authorize("club_admin", "super_admin"),
  upload.array("images", 5), 
  uploadEventImages
);

// Get event image gallery
router.get("/:id/images", getEventGallery);

module.exports = router;
