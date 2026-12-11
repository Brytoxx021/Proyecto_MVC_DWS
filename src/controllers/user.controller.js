const usersServices = require("../services/user.service");
const profileServices = require("../services/profile.service");

//Sólo en el CONTROLLER, se trabaja con REQ y RES

//Función para obtener todos los categorias
exports.findAllUsers = async (req, res) => {
    try {
        const users = await usersServices.getAll()
		res.locals.tituloEJS = "Listado"
        res.render("users/index", { users })
    } catch (error) {
        res.status(500).send(error.message)
    }
}

exports.findUserById = async (req, res) => {
  const { id } = req.params;
  const user = await usersServices.getById(id);
  if (user) {
	res.locals.tituloEJS = "Detalles";
	res.render("users/show.ejs", { user });
  } else {
	res.locals.tituloEJS = "Error";
	res.status(400).send("Comentario no encontrado");
  }
};

exports.showNewUser = async (req, res) => {
  res.locals.tituloEJS = "Alta";
  res.render("users/new.ejs", { profile: await profileServices.getAll() });
};

exports.createUser = async (req, res) => {
  await usersServices.create(req.body);
  res.redirect("/");
};

exports.showEditUser = async (req, res) => {
  const { id } = req.params;
  const user = await usersServices.getById(id);

  if (user) {
	res.locals.tituloEJS = "Edición";
	res.render("users/edit.ejs", { profile: await profileServices.getAll() });
  } else {
	res.locals.tituloEJS = "Error";
	res.status(400).send("Comentario no encontrado");
  }
};

exports.editUser = async (req, res) => {
  const { id } = req.params;
  const userUpdated = await usersServices.update(id, req.body);
  if (userUpdated) {
	res.redirect("users/");
  } else {
	res.locals.tituloEJS = "Error";
	res.status(400).send("Comentario no actualizado");
  }
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  const userDeleted = await usersServices.remove(id);
  if (userDeleted) {
	res.redirect("users/");
  } else {
	res.locals.tituloEJS = "Error";
	res.status(400).send("Comentario no eliminado");
  }
};
