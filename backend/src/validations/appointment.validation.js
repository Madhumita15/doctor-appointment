const joi = require("joi");

class AppointmentValidation {
  static createAppointment = joi.object({
    userId: joi.string().required().messages({
      "string.empty": "userId is required",
      "any.required": "userId is required",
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
}

module.exports = AppointmentValidation;
