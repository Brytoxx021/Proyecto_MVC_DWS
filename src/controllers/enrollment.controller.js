const EnrollmentService = require("../services/enrollment.service");

exports.findAllEnrollments = async (req, res) => {
  const enrollments = await EnrollmentService.getAll();
  res.locals.tituloEJS = "Enrollments";
  res.render("enrollments/index", { enrollments });
};

exports.findEnrollmentById = async (req, res) => {
  const { id } = req.params;
  const enrollment = await EnrollmentService.getById(id);
  if (enrollment) {
    res.locals.tituloEJS = "Detalles";
    res.render("enrollments/show.ejs", { enrollment });
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Comentario no encontrado");
  }
};

exports.showNewEnrollment = async (req, res) => {
  res.locals.tituloEJS = "Alta";
  res.render("enrollments/new.ejs", { enrollments: await EnrollmentService.getAll() });
};

exports.createEnrollment = async (req, res) => {
  await EnrollmentService.create(req.body);
  res.redirect("/");
};

exports.showEditEnrollment = async (req, res) => {
  const { id } = req.params;
  const enrollment = await EnrollmentService.getById(id);

  if (enrollment) {
    res.locals.tituloEJS = "Edición";
    res.render("enrollments/edit.ejs", { enrollment, enrollments: await EnrollmentService.getAll() });
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Comentario no encontrado");
  }
};

exports.editEnrollment = async (req, res) => {
  const { id } = req.params;
  const enrollmentUpdated = await EnrollmentService.update(id, req.body);
  if (enrollmentUpdated) {
    res.redirect("enrollments/");
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Comentario no actualizado");
  }
};

exports.deleteEnrollment = async (req, res) => {
  const { id } = req.params;
  const enrollmentDeleted = await EnrollmentService.remove(id);
  if (enrollmentDeleted) {
    res.redirect("enrollments/");
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Comentario no eliminado");
  }
};
