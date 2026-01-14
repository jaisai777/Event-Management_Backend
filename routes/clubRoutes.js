const express = require("express");
const router = express.Router();

const {
  createClub,
  updateClub,
  getClubHistory,
  getAllClubs   // 👈 ADD THIS
} = require("../controllers/clubController");



const { protect, authorize } = require("../middleware/authMiddleware");

// Create club
router.post(
  "/create",
  protect,
  authorize("club_admin", "super_admin"),
  createClub
);

// Update club
router.put(
  "/:id",
  protect,
  authorize("club_admin", "super_admin"),
  updateClub
);

// Get complete club history
router.get("/:id/history", getClubHistory);
// Public - list all clubs
router.get("/", getAllClubs);

module.exports = router;
