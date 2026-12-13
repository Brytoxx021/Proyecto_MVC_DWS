const EnrollmentService = require("../services/enrollment.service");
const CourseService = require("../services/course.service");
const UserService = require("../services/user.service");
const StatusService = require("../services/status.service");

exports.findAllEnrollments = async (req, res) => {
  const enrollments = await EnrollmentService.getAll();
  res.locals.tituloEJS = "Enrollments";
  res.render("enrollments/index", { enrollments });
};

/* exports.findEnrollmentById = async (req, res) => {
  const { id } = req.params;
  const enrollment = await EnrollmentService.getById(id);
  if (enrollment) {
    res.locals.tituloEJS = "Detalles";
    res.render("enrollments/show.ejs", { enrollment });
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Comentario no encontrado");
  }
}; */

exports.showNewEnrollment = async (req, res) => {
  res.locals.tituloEJS = "Alta";
  res.render("enrollments/new.ejs", { courses: await CourseService.getAll(), users: await UserService.getAll(), status: await StatusService.getAll() });
};

exports.createEnrollment = async (req, res) => {
  try{
  await EnrollmentService.create(req.body);
  res.redirect("/enrollments");
  }catch(error){
    res.status(400).send(error.message);
  }
};

exports.showEditEnrollment = async (req, res) => {
  const { id } = req.params;
  const enrollment = await EnrollmentService.getById(id);

  if (enrollment) {
    res.locals.tituloEJS = "Edición";
    res.render("enrollments/edit.ejs", { enrollment, courses: await CourseService.getAll(), users: await UserService.getAll(), status: await StatusService.getAll() });
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Comentario no encontrado");
  }
};

exports.editEnrollment = async (req, res) => {
  const { id } = req.params;
  try{
  const enrollmentUpdated = await EnrollmentService.update(id, req.body);
  if (enrollmentUpdated) {
    res.redirect("/enrollments");
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Comentario no actualizado");
  }
  }catch(error){
    res.status(400).send(error.message);
  }
  
};

exports.deleteEnrollment = async (req, res) => {
  const { id } = req.params;
  const enrollmentDeleted = await EnrollmentService.remove(id);
  if (enrollmentDeleted) {
    res.redirect("/enrollments");
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Comentario no eliminado");
  }
};
