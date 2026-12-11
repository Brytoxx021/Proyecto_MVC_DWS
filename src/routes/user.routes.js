const userController = require("../controllers/user.controller")
const express = require("express")
const router = express.Router()

router.get("/", userController.findAllUsers)

module.exports = router
