const httpStatusCode = require("../utils/httpStatusCode");

const validation = (schema) => {
  return async (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      stripUnknown: true,
      abortEarly: false,
    });

    if (error) {
      return res.status(httpStatusCode.BAD_REQUEST).json({
        success: false,
        errors: error.details.map((err) => ({
          field: err.path.join("."),
          error: err.message,
        })),
      });
    }
    req.body = value;
    next();
  };
};

module.exports = validation;
