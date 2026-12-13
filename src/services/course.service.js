const courseModel = require("../models/course.model");
const enrollmentModel = require("../models/enrollment.model");


const validarFechas = (startDate, endDate) => {
  const inicio = new Date(startDate);
  const fin = new Date(endDate);

  if (Number.isNaN(inicio.getTime()) || Number.isNaN(fin.getTime())) {
    throw new Error("Las fechas del curso no son válidas");
  }
  if (fin < inicio) {
    throw new Error("La fecha de fin no puede ser anterior a la de inicio");
  }
};

exports.create = async (data) => {
  validarFechas(data.startDate, data.endDate)
  const newCourse = new courseModel(data);
  return await newCourse.save();
};

exports.getAll = async () => await courseModel.find();
exports.getById = async (id) => await courseModel.findById(id);

exports.update = async (id, data) => {
  validarFechas(data.startDate, data.endDate)
  return await courseModel.findByIdAndUpdate(id, data,{
        new: true,
        runValidators: true
    });
};

exports.remove = async (id) => {
  const tieneMatriculas = await enrollmentModel.exists({ courseId: id });
  if (tieneMatriculas) return null;
  return await courseModel.findByIdAndDelete(id);
};
