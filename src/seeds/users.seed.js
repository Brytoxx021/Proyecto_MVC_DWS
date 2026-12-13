const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const { conectarMongoDB } = require("../utils/mongodb.config");
const Profile = require("../models/profile.model");

const profilesIniciales = [
    { nombre: "Administrador" },
    { nombre: "Profesor" },
    { nombre: "Alumno" },
];

const ejecutarSeed = async () => {
    try {
        console.log("Conectando a MongoDB...");
        await conectarMongoDB();
        console.log("¡Conexión exitosa!");

        console.log("Insertando perfiles que falten...");
        for (const profile of profilesIniciales) {
            const nombre = profile.nombre.toLowerCase();
            await Profile.updateOne(
                { nombre },
                { $setOnInsert: { nombre } },
                { upsert: true, runValidators: true }
            );
        }
        console.log(`Se procesaron ${profilesIniciales.length} perfiles.`);

    } catch (error) {
        console.error("Error durante el proceso de seeding:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
        console.log("Conexión cerrada.");
    }
};

ejecutarSeed();