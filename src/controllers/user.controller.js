const usersServices = require("../services/user.service");


//Sólo en el CONTROLLER, se trabaja con REQ y RES

//Función para obtener todos los categorias
exports.findAllUsers = async (req, res) => {
    try {
        const users = await usersServices.getAll()
        res.render("users/index", { users })
    } catch (error) {
        res.status(500).send(error.message)
    }
}
/*
//Función para obtener categoria por ID
exports.findUserById = async (req, res) => {
	const { id } = req.params;
	const categoria = await usersServices.getById(id);
	if (categoria) {
		res.status(200).json(categoria);
	} else {
		//Si no existe el categoria, lanzar error personalizado
		res.status(404).json("Categoria no encontrado");
	}
};



exports.createUser = async (req, res) => {
	const categoriaCreada = await usersServices.create(req.body);
	res.status(201).json(categoriaCreada);
};

exports.editUser = async (req, res) => {
	const { id } = req.params;
	const categorieUpdated = await usersServices.update(id, req.body);
	if (categorieUpdated) {
		res.status(200).json(categorieUpdated)
	} else {
		res.status(404).json("Categoría no encontrada")
	}
};

exports.deleteUser = async (req, res) => {
	const { id } = req.params;
	const categorieDeleted = await usersServices.remove(id);
	if (categorieDeleted) {
		res.status(200).json(categorieDeleted)
	} else {
		res.status(404).json("Categoría no encontrada")
	}
};
*/