const express = require("express");
const router = express.Router();
const asyncHandeler = require("../middleware/asyncHandeler.middleware");
const doctorController = require("../controller/doctor.controller");
const validation = require("../validations/index");
const doctorValidation = require("../validations/doctor.validation");
const authMiddleware = require("../middleware/auth.middleware");

router.post(
  "/doctors",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin"),
  validation(doctorValidation.createDoctor),
  asyncHandeler(doctorController.createDoctor),
);
router.get(
  "/doctors",
  authMiddleware.verifyToken,
  asyncHandeler(doctorController.getAllDoctor),
);

router.get(
  "/doctors/:id",
  authMiddleware.verifyToken,
  asyncHandeler(doctorController.getDoctorById),
);

module.exports = router;
