const Appointment = require("../models/appointment.model");
const httpStatusCode = require("../utils/httpStatusCode");

const createAppointmentService = async ({ date, time, userId, doctorId }) => {
  const existingAppointment = await Appointment.findOne({
    doctorId,
    date,
    time,
  });

  if (existingAppointment) {
    const error = new Error("Doctor has no avaliable seats");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  try {
    const newAppointment = await Appointment.create({
      date,
      time,
      userId,
      doctorId,
    });

    return newAppointment;
  } catch (error) {
    if (error.code === 11000) {
      const duplicateError = new Error(
        "This appointment slot is already booked",
      );

      duplicateError.statusCode = httpStatusCode.CONFLICT;
      throw duplicateError;
    }

    throw error;
  }
};

const getMyAppointmentService = async (userId) => {
  console.log("userId", userId);
  const appointments = await Appointment.find({
    userId: userId,
  })
    .sort({ createdAt: -1 })
    .populate("doctorId", "name specialization")
    .populate("userId", "name");

  return appointments;
};

const getAllAppointmentService = async () => {
  const appointments = await Appointment.find()
    .sort({ createdAt: -1 })
    .populate("doctorId", "name specialization")
    .populate("userId", "name");

  return appointments;
};

const changeAppointmentStatusService = async ({
  appointmentId,
  status,
  userId,
}) => {
  const appointment = await Appointment.findOne({
    _id: appointmentId,
    userId: userId,
  });
  if (!appointment) {
    const error = new Error("Appointment not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  appointment.status = status;
  const updatedAppointment = await appointment.save();
  return updatedAppointment;
};

module.exports = {
  createAppointmentService,
  getMyAppointmentService,
  getAllAppointmentService,
  changeAppointmentStatusService,
};
