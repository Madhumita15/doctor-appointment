const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const appointmentSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: [true, "UserId is required"],
    },
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: "doctor",
      required: [true, "DoctorId is required"],
    },
    date: {
      type: Date,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["booked", "cancelled"],
      default: "booked",
    },
  },
  {
    timestamps: true,
  },
);

appointmentSchema.index(
  {
    doctorId: 1,
    date: 1,
    time: 1,
  },
  {
    unique: true,
  },
);

const appointmentModel = mongoose.model("appointment", appointmentSchema);
module.exports = appointmentModel;
