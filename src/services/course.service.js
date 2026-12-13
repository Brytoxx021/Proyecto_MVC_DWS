const courseModel = require("../models/course.model");

exports.create = async (data) => {
  const newCourse = new courseModel(data);
  return await newCourse.save();
};

exports.getAll = async () => await courseModel.find();
exports.getById = async (id) => await courseModel.findById(id);

exports.update = async (id, data) => {
  return await courseModel.findByIdAndUpdate(id, data);
};

exports.remove = async (id) => {
  return await courseModel.findByIdAndDelete(id);
};
