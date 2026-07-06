const Registration = require("../models/Registration");

exports.registerEvent = async (req, res) => {
  const registration = await Registration.create({
    user: req.user._id,
    event: req.params.eventId,
  });

  res.status(201).json(registration);
};