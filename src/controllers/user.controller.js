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
  res.render("users/new.ejs", { profile: profiles});
};

exports.createUser = async (req, res) => {
  try{
    await userService.create(req.body);
    res.redirect("/users");
  }catch(error){
    res.status(400).send(error.message)
  }
  
};

exports.showEditUser = async (req, res) => {
  const { id } = req.params;
  const user = await userService.getById(id);
  if (user) {
	res.locals.tituloEJS = "Edición";
	res.render("users/edit.ejs", {user, profile: await profileService.getAll() });
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Usuario no encontrado");
  }
};

exports.editUser = async (req, res) => {
  try{
  const { id } = req.params;
  const userData = { ...req.body };
  if (!userData.profile) delete userData.profile;

  const userUpdated = await userService.update(id, userData);
  if (userUpdated) {
	res.redirect("/users");
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Usuario no actualizado");
  }
  }catch (error){
    res.status(400).send(error.message);
  }
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  const userDeleted = await userService.remove(id);
  if (userDeleted) {
	res.redirect("/users");
  } else {
    res.locals.tituloEJS = "Error";
    res.status(400).send("Usuario no eliminado");
  }
};
