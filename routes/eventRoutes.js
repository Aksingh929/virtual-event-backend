const express = require("express");
const { createEvent, getEvents } = require("../controllers/eventController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/", protect, authorize("admin", "organizer"), createEvent);
router.get("/", getEvents);

module.exports = router;