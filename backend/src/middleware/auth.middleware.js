const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const httpStatusCode = require("../utils/httpStatusCode");

class AuthMiddleware {
  static async verifyToken(req, res, next) {
    try {
      const token = req.cookies.token;
      if (!token) {
        return res.status(httpStatusCode.UNAUTHORIZED).json({
          status: false,
          message: "No token provided, please login",
        });
      }
      const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
      const user = await User.findOne({
        _id: decode._id,
      });

      if (!user) {
        return req.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User not found",
        });
      }

      req.user = {
        _id: user._id,
        role: user.role
      }

      next()
    } catch (error) {
      console.log(error);
      return req.status(httpStatusCode.UNAUTHORIZED).json({
          success: false,
          message: "Invalid or expired  token",
        });
    }
  }

    static roleCheck(...roles) {
    return (req, res, next) => {
      if (!roles.includes(req.user.role)) {
        return res.status(httpStatusCode.FORBIDDEN).json({
          status: false,
          message: "Access Denied",
        });
      }
      next();
    };
  }
}

module.exports = AuthMiddleware;
