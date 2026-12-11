//require("dotenv").config() //Acceder a .env (variables de entorno)
//ODM (Object Data Mapper) 
const mongoose = require("mongoose") //npm i mongoose

exports.conectarMongoDB = async() => {
    //Mongoose, conéctate con la cadena de conexión de MONGODB del .env
    return mongoose.connect(process.env.MONGODB_URI)
}