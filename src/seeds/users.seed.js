require("dotenv").config({
    path: require("path").resolve(__dirname, "../.env")
}); // Carga las variables de entorno desde el archivo .env
const { conectarMongoDB } = require("../utils/mongodb.config"); // Ajusta la ruta según dónde tengas tu función de conexión
const Profile = require("../models/profile.model"); // Ajusta la ruta a tu modelo de categoría

const profilesIniciales = [
    { nombre: "Administrador" },
    { nombre: "Profesor" },
    { nombre: "Alumno" },
];

const ejecutarSeed = async () => {
    try {
        // 1. Conectarnos a MongoDB
        console.log("Conectando a MongoDB...");
        await conectarMongoDB();
        console.log("¡Conexión exitosa!");

        for (const perfil of profilesIniciales) {
        const nombre = perfil.nombre.toLowerCase();

        await Profile.findOneAndUpdate(
            { nombre },
            { $setOnInsert: { nombre } },
                    { upsert: true, new: true, runValidators: true }
        );
        }

        // Mostramos las categorías insertadas en consola
        console.log("Perfiles registrados o ya existentes.");

    } catch (error) {
        console.error("Error durante el proceso de seeding:", error.message);
        process.exitCode = 1;
    } finally {
        // 4. Cerramos la conexión al terminar
        const mongoose = require("mongoose");
        await mongoose.connection.close();
        console.log("Conexión cerrada.");
    }
};

ejecutarSeed();