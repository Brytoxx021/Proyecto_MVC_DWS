const Profile = require("../models/profile.model")

exports.getAll = async() => await Profile.find()