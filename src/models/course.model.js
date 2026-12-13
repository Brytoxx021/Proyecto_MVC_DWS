const mongoose = require("mongoose")

const courseSchema = new mongoose.Schema({
    //_id
    title:{
        type:String,
        required:true,
        lowercase:true,
        unique:true
    },
    description:{
        type:String,
        required:true,
        lowercase:true,
        unique:false
    },
    category:{
        type:String,
        required:true,
        lowercase:true,
        unique:false
    },
    startDate:{
        type:Date,
        required:true
    },
    endDate:{
        type:Date,
        required:true
    },
    location:{
        type:String,
        required:true,
        lowercase:true,
        unique:false
    }
}, {
    timestamps:true,
    versionKey:false
})

const Course = mongoose.model("course",courseSchema)
module.exports = Course
