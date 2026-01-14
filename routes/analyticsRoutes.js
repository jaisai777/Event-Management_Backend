const express = require("express");
const router = express.Router();

const { getAnalytics } = require("../controllers/analyticsController");
const { protect, authorize } = require("../middleware/authMiddleware");

// Super Admin only
router.get("/", protect, authorize("super_admin"), getAnalytics);

module.exports = router;
