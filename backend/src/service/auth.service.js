const User = require("../models/user.model");
const { generateToken } = require("../utils/generateToken");
const httpStatusCode = require("../utils/httpStatusCode");
const SendEmail = require("../utils/sendMail");
const OTP = require("../models/otp.model");

const registerService = async ({ name, email, password }) => {
  const existingEmail = await User.findOne({ email: email });
  if (existingEmail) {
    const error = new Error("Email already exist");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  const newUser = new User({
    name,
    email,
    password,
  });
  const user = await newUser.save();
  // await SendEmail.verifyMail(user);
  return;
};

const mailVerifyService = async ({ email, otp }) => {
  const user = await User.findOne({
    email: email,
  });
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }
  // if (user.isEmailVerified) {
  //   const error = new Error("Email already verified");
  //   error.statusCode = httpStatusCode.BAD_REQUEST;
  //   throw error;
  // }

  const findOtp = await OTP.findOne({
    userId: user._id,
    otp: String(otp),
  });

  if (!findOtp) {
    const error = new Error("OTP not found, Try again!");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  if (findOtp) {
    if (findOtp.expiresAt.getTime() < Date.now()) {
      await SendEmail.verifyMail(user);
      const error = new Error("OTP not found, new OTP send to your mail!");
      error.statusCode = httpStatusCode.BAD_REQUEST;
      throw error;
    }
  }

  user.isEmailVerified = true
  await user.save()
  await OTP.deleteMany({userId: user._id})
  return 
};

const loginService = async ({ email, password }) => {
  const user = await User.findOne({
    email: email,
  });
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }
  if (!user.isEmailVerified) {
    const error = new Error("Email is not verified");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  const isMatch = user.comparePassword(password);
  if (!isMatch) {
    const error = new Error("Invalid credentials");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  const token = generateToken(user);
  return { user, token };
};

module.exports = { registerService, loginService, mailVerifyService };
