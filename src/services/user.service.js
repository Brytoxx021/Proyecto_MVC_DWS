const userModel = require("../models/user.model")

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

exports.remove = async(id) =>
    await userModel.findByIdAndDelete(id)