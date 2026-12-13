const courseController = require("../controllers/course.controller");
const express = require("express");
const router = express.Router();

router.get("/", courseController.findAllCourses);

router.get("/new", courseController.showNewCourse);

router.post("/", courseController.createCourse);

router.get("/:id/edit", courseController.showEditCourse);

router.get("/:id", courseController.findCourseById);

router.patch("/:id", courseController.editCourse);

router.delete("/:id", courseController.deleteCourse);

module.exports = router;
