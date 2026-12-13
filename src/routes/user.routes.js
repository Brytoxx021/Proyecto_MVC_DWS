const userController = require("../controllers/user.controller");
const express = require("express");
const router = express.Router();

router.get("/", userController.findAllUsers);
router.get("/new", userController.showNewUser);
router.post("/", userController.createUser);
router.get("/:id/edit", userController.showEditUser);
router.get("/:id", userController.findUserById);
router.patch("/:id", userController.editUser);
router.delete("/:id", userController.deleteUser);

module.exports = router;
