const userModel = require("../models/user.model")
const enrollmentModel = require("../models/enrollment.model");

exports.getAll = async () =>
  await userModel.find().populate("profile", "nombre").lean();

exports.getById = async (id) =>
  await userModel.findById(id).populate("profile", "nombre").lean();

exports.create = async (data) => {
  const newUser = new userModel(data);
  return await newUser.save();
};

exports.update = async (id, data) =>
  await userModel.findByIdAndUpdate(id, data,{new: true, runValidators: true});

exports.remove = async(id) =>{
    const tieneMatriculas = await enrollmentModel.exists({ userId: id });
    if (tieneMatriculas) return null;

    return await userModel.findByIdAndDelete(id)
}
