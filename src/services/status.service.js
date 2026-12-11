const statusModel = require("../models/status.model");

exports.getAll = async () => await statusModel.find();
exports.getById = async (id) => await statusModel.findById(id).populate("status", "name");