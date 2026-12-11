const mongoose = require("mongoose")

const profileSchema = new mongoose.Schema({
    //_id
    nombre:{
        type:String,
        required:true,
        lowercase:true,
        unique:true
    }
})

const Profile = mongoose.model("profile",profileSchema)
module.exports = Profile