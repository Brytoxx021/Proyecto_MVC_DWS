const enrollmentModel = require("../models/enrollment.model");

const courseModel = require("../models/course.model"); //para buscar la fecha de inicio y fin del curso

// CREATE

async function compararFecha({userId, courseId}, excluirId = null){
  let cursoNuevo = await courseModel.findById(courseId);
  
  const filtro = { userId };
  if(excluirId) filtro._id = { $ne: excluirId };//$ne es "distinto de" en MongoDB filtro para evitar que se use la matricula que se edita

  let matriculas = await enrollmentModel.find(filtro).populate("courseId", "startDate endDate");
  
  for (let m of matriculas){
    if (!m.courseId) continue;
    if (m.courseId.startDate <= cursoNuevo.endDate && m.courseId.endDate >= cursoNuevo.startDate){
      throw new Error("Las fechas se solapan");
    }  
  }
}

exports.create = async (data) => {
  const newEnrollment = new enrollmentModel(data);
  await compararFecha(newEnrollment)
  return await newEnrollment.save();
};

// READ

exports.getAll = async () => await enrollmentModel.find()
                            .populate("status", "name")
                            .populate("courseId","title category")
                            .populate("userId", "firstName lastName");
exports.getById = async (id) => await enrollmentModel.findById(id)
                            .populate("status", "name")
                            .populate("courseId","title category")
                            .populate("userId", "firstName lastName");
exports.getByUserId = async (userId) => await enrollmentModel.find({ userId: userId });
exports.getByCourseId = async (courseId) => await enrollmentModel.find({ courseId: courseId });

// UPDATE

exports.update = async (id, data) => {
  await compararFecha(data, id);
  return await enrollmentModel.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    });
};

// DELETE

exports.remove = async (id) => {
  return await enrollmentModel.findByIdAndDelete(id);
};
