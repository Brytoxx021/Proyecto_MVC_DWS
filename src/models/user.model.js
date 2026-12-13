const mongoose = require("mongoose");

const usersSchema = new mongoose.Schema(
	{
		//_id --> ID UUID (como la PK) - NO es un String. Es un ObjectId. Se genera automáticamente
		usuario: {
			type: String,
			required: true, //NOT NULL SQL
		},
		dni: {
			type: String,
			required: true,
		},
		firstName: {
			type: String,
			required: true,
		},
		lastName: {
			type: String,
			required: true,
		},
		email: {
			type: String,
			required: true,
		},
		phone: {
			type: String,
			required: true,
		},
		birthDate: {
			type: Date,
			required: true,
		},
		profile: {
			type: mongoose.Schema.Types.ObjectId, //type:String
			ref: "profile", //FK --> necesario para POPULATE
			required: true,
		},
	},
	{ 
		timestamps: true,
		versionKey: false,
	},
);

//Creamos el MODELO a partir del ESQUEMA MONGOOSE
const user = mongoose.model("user", usersSchema, "users");

//Exportamos para poderlo usar en el SERVICE
module.exports = user;
