const joi = require("joi");

class AppointmentValidation {
  static createAppointment = joi.object({
    doctorId: joi.string().required().messages({
      "string.empty": "doctorId is required",
      "any.required": "doctorId is required",
    }),
    date: joi.date().required().messages({
      "date.base": "Please provide a valid date",
      "any.required": "Date is required",
    }),

    time: joi.string().trim().required().messages({
      "string.empty": "Time is required",
      "any.required": "Time is required",
    }),
  });

  static updateAppointmentStatus = joi.object({
    status: joi.string().valid("booked", "cancelled").required().messages({
      "string.empty": "status is required",
      "any.only": "status must be booked or cancelled",
      "any.required": "status is required",
    }),
  })
}

module.exports = AppointmentValidation;
