const Appointment = require("../models/Appointment");

// Create Appointment
exports.createAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body);

    res.status(201).json({
      success: true,
      data: appointment
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get All Appointments
exports.getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find();

    res.json(appointments);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Update Appointment
exports.updateAppointment = async (req, res) => {
  try {
    const appointment =
      await Appointment.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(appointment);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Delete Appointment
exports.deleteAppointment = async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Appointment Deleted"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};