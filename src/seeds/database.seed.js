require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });

const mongoose = require("mongoose");
const { conectarMongoDB } = require("../utils/mongodb.config");
const Profile = require("../models/profile.model");
const User = require("../models/user.model");
const Course = require("../models/course.model");
const Status = require("../models/status.model");
const Enrollment = require("../models/enrollment.model");

const profiles = ["administrador", "profesor", "alumno"];

const users = [
  {
    dni: "00000001A",
    firstName: "Alex",
    lastName: "Administrador",
    email: "admin@example.test",
    phone: "600000001",
    birthDate: "1985-04-12",
    profile: "administrador",
  },
  {
    dni: "00000002B",
    firstName: "Patricia",
    lastName: "Docente",
    email: "docente@example.test",
    phone: "600000002",
    birthDate: "1990-08-23",
    profile: "profesor",
  },
  {
    dni: "00000003C",
    firstName: "Lucía",
    lastName: "Estudiante",
    email: "alumna@example.test",
    phone: "600000003",
    birthDate: "2004-02-17",
    profile: "alumno",
  },
  {
    dni: "00000004D",
    firstName: "Hugo",
    lastName: "Estudiante",
    email: "alumno@example.test",
    phone: "600000004",
    birthDate: "2003-11-05",
    profile: "alumno",
  },
];

const courses = [
  {
    title: "DAW 1 - Grupo A",
    description: "Primer curso del ciclo formativo de Desarrollo de Aplicaciones Web.",
    category: "desarrollo de aplicaciones web",
    startDate: "2026-09-14",
    endDate: "2027-06-18",
    location: "aula 1",
  },
  {
    title: "DAW 2 - Grupo A",
    description: "Segundo curso del ciclo formativo de Desarrollo de Aplicaciones Web.",
    category: "desarrollo de aplicaciones web",
    startDate: "2026-09-14",
    endDate: "2027-06-18",
    location: "aula 2",
  },
  {
    title: "DAM 1 - Grupo A",
    description: "Primer curso del ciclo formativo de Desarrollo de Aplicaciones Multiplataforma.",
    category: "desarrollo de aplicaciones multiplataforma",
    startDate: "2026-09-14",
    endDate: "2027-06-18",
    location: "aula 3",
  },
  {
    title: "DAM 2 - Grupo A",
    description: "Segundo curso del ciclo formativo de Desarrollo de Aplicaciones Multiplataforma.",
    category: "desarrollo de aplicaciones multiplataforma",
    startDate: "2026-09-14",
    endDate: "2027-06-18",
    location: "aula 4",
  },
];

const statuses = ["pendiente", "confirmada", "cancelada"];

const seedEnrollments = async (usersByDni, coursesByTitle, statusesByName) => {
  const enrollments = [
    {
      dni: "00000003C",
      courseTitle: "DAW 1 - Grupo A",
      enrollmentDate: "2026-09-01",
      status: "confirmada",
      notes: "Matrícula de demostración.",
    },
    {
      dni: "00000004D",
      courseTitle: "DAW 1 - Grupo A",
      enrollmentDate: "2026-09-01",
      status: "pendiente",
      notes: "Pendiente de confirmación de plaza.",
    },
  ];

  for (const enrollment of enrollments) {
    const user = usersByDni.get(enrollment.dni);
    const course = coursesByTitle.get(enrollment.courseTitle);
    const status = statusesByName.get(enrollment.status);

    await Enrollment.findOneAndUpdate(
      { userId: user._id, courseId: course._id },
      {
        $set: {
          userId: user._id,
          courseId: course._id,
          enrollmentDate: new Date(`${enrollment.enrollmentDate}T00:00:00.000Z`),
          status: status._id,
          notes: enrollment.notes,
        },
      },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
    );
  }
};

const ejecutarSeed = async () => {
  try {
    await conectarMongoDB();

    const profilesByName = new Map();
    for (const nombre of profiles) {
      const profile = await Profile.findOneAndUpdate(
        { nombre },
        { $setOnInsert: { nombre } },
        { upsert: true, new: true, runValidators: true },
      );
      profilesByName.set(nombre, profile);
    }

    const usersByDni = new Map();
    for (const userData of users) {
      const { profile: profileName, ...fields } = userData;
      const user = await User.findOneAndUpdate(
        { dni: fields.dni },
        {
          $set: {
            ...fields,
            birthDate: new Date(`${fields.birthDate}T00:00:00.000Z`),
            profile: profilesByName.get(profileName)._id,
          },
        },
        { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
      );
      usersByDni.set(userData.dni, user);
    }

    const coursesByTitle = new Map();
    for (const courseData of courses) {
      const course = await Course.findOneAndUpdate(
        { title: courseData.title },
        {
          $set: {
            ...courseData,
            startDate: new Date(`${courseData.startDate}T00:00:00.000Z`),
            endDate: new Date(`${courseData.endDate}T00:00:00.000Z`),
          },
        },
        { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
      );
      coursesByTitle.set(courseData.title, course);
    }

    const statusesByName = new Map();
    for (const name of statuses) {
      const status = await Status.findOneAndUpdate(
        { name },
        { $setOnInsert: { name } },
        { upsert: true, new: true, runValidators: true },
      );
      statusesByName.set(name, status);
    }

    await seedEnrollments(usersByDni, coursesByTitle, statusesByName);
    console.log("Seeds insertadas o actualizadas correctamente.");
  } catch (error) {
    console.error("Error al cargar las seeds:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

ejecutarSeed();
