const {
  registerService,
  loginService,
  mailVerifyService,
} = require("../service/auth.service");
const httpStatusCode = require("../utils/httpStatusCode");

class AuthController {
  async register(req, res) {
    const { name, email, password } = req.body;
    await registerService({ name, email, password });
    return res.status(httpStatusCode.CREATED).json({
      message: "User registered successfully and otp send to your email",
      success: true,
    });
  }

  async mailVerify(req, res) {
    const { email, otp } = req.body;
    await mailVerifyService({ email, otp });
    return res.status(httpStatusCode.OK).json({
      message: "Email verified successfully!",
      success: true,
    });
  }

  async login(req, res) {
    const { email, password } = req.body;
    const { user, token } = await loginService({ email, password });

    res.cookie("token", token, {
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.status(httpStatusCode.OK).json({
      message: "Login successfully!",
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  }

  async logout(req, res) {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });
    return res.status(httpStatusCode.OK).json({
      message: "Logout successfully!",
      success: true,
    });
  }
}

module.exports = new AuthController();
