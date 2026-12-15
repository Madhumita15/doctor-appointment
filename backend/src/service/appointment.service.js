const Appointment = require("../models/appointment.model");
const httpStatusCode = require("../utils/httpStatusCode");

const createAppointmentService = async ({ date, time, userId, doctorId }) => {
  const existingAppointment = await Appointment.findOne({
    doctorId,
    date,
    time,
  });

  console.log("kahsgjdg")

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


const getMyAppointmentService = async(userId)=>{
    const appointments = await Appointment.find({
        userId: userId
    })

    return appointments
}


const getAllAppointmentService = async()=>{
    const appointments = await Appointment.find()

    return appointments
}

module.exports = { createAppointmentService, getMyAppointmentService, getAllAppointmentService };
