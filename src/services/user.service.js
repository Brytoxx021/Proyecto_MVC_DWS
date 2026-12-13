const userModel = require("../models/user.model")
const enrollmentModel = require("../models/enrollment.model");

exports.getAll = async() =>
    await userModel.find().populate("profile", "nombre")

exports.getById = async(id) =>
    await userModel.findById(id).populate("profile", "nombre")

exports.create = async(datos) => {
    const newUser = new userModel(datos)
    return await newUser.save()
}

exports.update = async(id, datos) =>
    await userModel.findByIdAndUpdate(id, datos, {
        new: true,
        runValidators: true
    }).populate("profile", "nombre")

exports.remove = async(id) =>{
    const tieneMatriculas = await enrollmentModel.exists({ userId: id });
    if (tieneMatriculas) return null;

    return await userModel.findByIdAndDelete(id)
    }