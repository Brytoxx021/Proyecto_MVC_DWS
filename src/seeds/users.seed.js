require("dotenv").config(); // Carga las variables de entorno desde el archivo .env
const { conectarMongoDB } = require("../utils/mongodb.config"); // Ajusta la ruta según dónde tengas tu función de conexión
const Profile = require("../models/user.model"); // Ajusta la ruta a tu modelo de categoría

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

        // 2. Borrado masivo para vaciar la colección antes de insertar
        console.log("Vaciando la colección de categorías...");
        const resultadoDelete = await Profile.deleteMany({}); //DELETE FROM Profiles
        console.log(`Se eliminaron ${resultadoDelete.deletedCount} categorías anteriores.`);

        // 3. Inserción masiva de los nuevos datos
        console.log("Insertando nuevas categorías...");
        const profilesInsertadas = await Profile.insertMany(profilesIniciales);
        console.log(`¡Se insertaron ${profilesInsertadas.length} categorías correctamente!`);

        // Mostramos las categorías insertadas en consola
        console.log("Categorías registradas:", profilesInsertadas);

    } catch (error) {
        console.error("Error durante el proceso de seeding:", error.message);
    } finally {
        // 4. Cerramos la conexión al terminar
        const mongoose = require("mongoose");
        await mongoose.connection.close();
        console.log("Conexión cerrada.");
        process.exit(0);
    }
};

ejecutarSeed();