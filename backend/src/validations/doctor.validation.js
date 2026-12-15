const joi = require("joi");

class DoctorValidation {
  static createDoctor = joi.object({
    name: joi.string().trim().required().messages({
      "string.empty": "Name is required",
      "any.required": "Name is required",
    }),
    specialization: joi.string().trim().required().messages({
      "string.empty": "Specialization is required",
      "any.required": "Specialization is required",
    }),
    fees: joi.number().min(1).required().messages({
      "number.base": "Fees is required",
      "number.min": "Fees must be greater than than zero",
      "any.required": "Fees is required",
    }),

    availableSlots: joi
      .array()
      .items(
        joi.object({
          date: joi.date().required().messages({
            "date.base": "Please provide a valid date",
            "any.required": "Date is required",
          }),

          time: joi.string().trim().required().messages({
            "string.empty": "Time is required",
            "any.required": "Time is required",
          }),
        }),
      )
      .min(1)
      .required()
      .messages({
        "array.base": "Available slots must be an array",
        "array.min": "At least one available slot is required",
        "any.required": "Available slots are required",
      }),
  });
}

module.exports = DoctorValidation;
