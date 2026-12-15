const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const otpSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: [true, "UserId is required"],
    },
    otp: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      reuired: true
    },
  },
  {
    timestamps: true,
  },
);

const otpModel = mongoose.model("otp", otpSchema);
module.exports = otpModel;
