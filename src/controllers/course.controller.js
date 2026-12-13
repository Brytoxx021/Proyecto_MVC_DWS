const CourseService = require("../services/course.service");

exports.findAllCourses = async (req, res) => {
  const courses = await CourseService.getAll();
  res.locals.tituloEJS = "Courses";
  res.render("courses/index", { courses });
};

exports.findCourseById = async (req, res) => {
  const { id } = req.params;
  const course = await CourseService.getById(id);
  if (course) {
    res.locals.tituloEJS = "Detalles";
    res.render("courses/show.ejs", { course });
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Curso no encontrado");
  }
};

exports.showNewCourse = async (req, res) => {
  res.locals.tituloEJS = "Nuevo curso";
  res.render("courses/new.ejs");
};

exports.createCourse = async (req, res) => {
  await CourseService.create(req.body);
  res.redirect("/courses");
};

exports.showEditCourse = async (req, res) => {
  const { id } = req.params;
  const course = await CourseService.getById(id);

  if (course) {
    res.locals.tituloEJS = "Edición";
    res.render("courses/edit.ejs", { course });
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Curso no encontrado");
  }
};

exports.editCourse = async (req, res) => {
  const { id } = req.params;
  const courseUpdated = await CourseService.update(id, req.body);
  if (courseUpdated) {
    res.redirect("/courses");
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Curso no actualizado");
  }
};

exports.deleteCourse = async (req, res) => {
  const { id } = req.params;
  const courseDeleted = await CourseService.remove(id);
  if (courseDeleted) {
    res.redirect("/courses");
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Curso no eliminado");
  }
};
