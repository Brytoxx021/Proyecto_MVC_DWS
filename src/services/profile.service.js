//const categorias = require("../models/categorias.model.json")
const Profile = require("../models/profile.model")

exports.getAll = async() => await Profile.find()