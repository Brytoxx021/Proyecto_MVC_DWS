const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const { conectarMongoDB } = require("../utils/mongodb.config");
const Course = require("../models/course.model");

const courseIniciales = [
    {
        title: "Curso de Autoayuda",
        description: "Taller práctico para mejorar la organización personal y la gestión del tiempo",
        category: "Desarrollo personal",
        startDate: new Date("2026-01-12"),
        endDate: new Date("2026-02-27"),
        location: "Aula 1"
    },
    {
        title: "Desarrollo web con Node.js",
        description: "Introducción a Node.js, Express y MongoDB con arquitectura MVC",
        category: "Informática",
        startDate: new Date("2026-02-02"),
        endDate: new Date("2026-04-24"),
        location: "Aula 2"
    },
    {
        title: "Inglés B2",
        description: "Preparación del nivel B2 con práctica oral y comprensión escrita",
        category: "Idiomas",
        startDate: new Date("2026-02-09"),
        endDate: new Date("2026-06-12"),
        location: "Aula 3"
    },
    {
        title: "Introducción a las bases de datos",
        description: "Fundamentos de modelado y consultas con bases de datos relacionales y NoSQL",
        category: "Informática",
        startDate: new Date("2026-03-02"),
        endDate: new Date("2026-04-17"),
        location: "Aula Virtual"
    }
];

const ejecutarSeed = async () => {
    try {
        console.log("Conectando a MongoDB...");
        await conectarMongoDB();
        console.log("¡Conexión exitosa!");

        console.log("Insertando o actualizando cursos...");
        for (const curso of courseIniciales) {
            await Course.updateOne(
                { title: curso.title.toLowerCase() },
                { $set: curso },
                { upsert: true, runValidators: true }
            );
        }
        console.log(`Se procesaron ${courseIniciales.length} cursos.`);

    } catch (error) {
        console.error("Error durante el proceso de seeding:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
        console.log("Conexión cerrada.");
    }
};

ejecutarSeed();
