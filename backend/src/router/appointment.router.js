const express = require("express");
const router = express.Router();
const asyncHandeler = require("../middleware/asyncHandeler.middleware");
const AppointmentController = require("../controller/appointment.controller");
const validation = require("../validations/index");
const appointmentValidation = require("../validations/appointment.validation");
const authMiddleware = require("../middleware/auth.middleware");

router.post(
  "/appointments",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("user"),
  validation(appointmentValidation.createAppointment),
  asyncHandeler(AppointmentController.createAppointment)
);


router.get(
  "/appointments/my",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("user"),
  asyncHandeler(AppointmentController.getMyAppointment)
);

router.get(
  "/appointments",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin"),
  asyncHandeler(AppointmentController.getAllAppointment)
);


router.patch(
  "/appointments/:id",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("user"),
  validation(appointmentValidation.updateAppointmentStatus),
  asyncHandeler(AppointmentController.changeAppointment)
);
module.exports = router;
