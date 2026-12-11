const mongoose = require("mongoose");

const usersSchema = new mongoose.Schema(
	{
		//_id --> ID UUID (como la PK) - NO es un String. Es un ObjectId. Se genera automáticamente
		usuario: {
			type: String,
			require: true, //NOT NULL SQL
		},
		dni: {
			type: String,
			require: true,
		},
		firstName: {
			type: String,
			require: true,
		},
		lastName: {
			type: String,
			require: true,
		},
		email: {
			type: String,
			require: true,
		},
		phone: {
			type: String,
			require: true,
		},
		birthDate: {
			type: Date,
			require: true,
		},
		profile: {
			type: mongoose.Schema.Types.ObjectId, //type:String
			ref: "profile", //FK --> necesario para POPULATE
			require: true,
		},
	},
	{ 
		timestamps: true,
		versionKey: false,
	},
);

//Creamos el MODELO a partir del ESQUEMA MONGOOSE
const user = mongoose.model("users", usersSchema);

//Exportamos para poderlo usar en el SERVICE
module.exports = user;
