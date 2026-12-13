const userService = require("../services/user.service");
const profileService = require("../services/profile.service");

exports.findAllUsers = async (req, res) => {
  const users = await userService.getAll();
  users.forEach((user) => {
    user.profile = user.profile ? user.profile.nombre : "Sin perfil";
  });
  res.locals.tituloEJS = "Listado";
  res.render("users/index", { users });
};

exports.findUserById = async (req, res) => {
  const { id } = req.params;
  const user = await userService.getById(id);
  if (user) {
    user.profile = user.profile ? user.profile.nombre : "Sin perfil";
    res.locals.tituloEJS = "Detalles";
    res.render("users/show.ejs", { user, u: user });
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Usuario no encontrado");
  }
};

exports.showNewUser = async (req, res) => {
  const profiles = await profileService.getAll();
  res.locals.tituloEJS = "Alta";
  res.render("users/new.ejs", {
    profile: profiles.map((profile) => ({
      _id: profile._id,
      name: profile.nombre,
    })),
  });
};

exports.createUser = async (req, res) => {
  const profiles = await profileService.getAll();
  const defaultProfile =
    profiles.find((profile) => profile.nombre.toLowerCase() === "alumno") ||
    profiles[0];
  if (!req.body.profile && !defaultProfile) {
    return res.status(400).send("No hay perfiles disponibles");
  }

  await userService.create({
    ...req.body,
    usuario: req.body.usuario || req.body.email,
    profile: req.body.profile || defaultProfile._id,
  });
  res.redirect("/users");
};

exports.showEditUser = async (req, res) => {
  const { id } = req.params;
  const user = await userService.getById(id);
  if (user) {
    user.name = `${user.firstName} ${user.lastName}`;
    user.birthDate = new Date(user.birthDate).toISOString().slice(0, 16);
    const profiles = await profileService.getAll();
    res.locals.tituloEJS = "Edición";
    res.render("users/edit.ejs", {
      user,
      profile: profiles.map((profile) => ({
        _id: profile._id,
        name: profile.nombre,
      })),
    });
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Usuario no encontrado");
  }
};

exports.editUser = async (req, res) => {
  const { id } = req.params;
  const userData = { ...req.body };
  if (!userData.profile) delete userData.profile;

  const userUpdated = await userService.update(id, userData);
  if (userUpdated) {
    res.redirect("/users/");
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Usuario no actualizado");
  }
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  const userDeleted = await userService.remove(id);
  if (userDeleted) {
    res.redirect("/users/");
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Usuario no eliminado");
  }
};
