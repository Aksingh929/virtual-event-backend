const express = require("express");
const { registerEvent } = require("../controllers/registrationController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/:eventId", protect, registerEvent);

module.exports = router;