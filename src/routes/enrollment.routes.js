const enrollmentController = require("../controllers/enrollment.controller");
const express = require("express");
const router = express.Router();

router.get("/", enrollmentController.findAllEnrollments);

router.get("/new", enrollmentController.showNewEnrollment);

router.post("/", enrollmentController.createEnrollment);

router.get("/:id/edit", enrollmentController.showEditEnrollment);

// router.get("/:id", enrollmentController.findEnrollmentById);

router.patch("/:id", enrollmentController.editEnrollment);

router.delete("/:id", enrollmentController.deleteEnrollment);

module.exports = router;
