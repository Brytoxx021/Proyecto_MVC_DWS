require("dotenv").config();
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

        console.log("Vaciando la colección de cursos...");
        const resultadoDelete = await Course.deleteMany({});
        console.log(`Se eliminaron ${resultadoDelete.deletedCount} cursos anteriores.`);

        console.log("Insertando nuevos cursos...");
        const courseInsertados = await Course.insertMany(courseIniciales);
        console.log(`¡Se insertaron ${courseInsertados.length} cursos correctamente!`);

        console.log("Cursos registrados:", courseInsertados);

    } catch (error) {
        console.error("Error durante el proceso de seeding:", error.message);
    } finally {
        const mongoose = require("mongoose");
        await mongoose.connection.close();
        console.log("Conexión cerrada.");
        process.exit(0);
    }
};

ejecutarSeed();
