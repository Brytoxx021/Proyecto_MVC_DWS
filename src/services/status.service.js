const statusModel = require("../models/status.model");

exports.getAll = async () => await statusModel.find();
exports.getByID = async () => await statusModel.findById(id).populate("status", "name");