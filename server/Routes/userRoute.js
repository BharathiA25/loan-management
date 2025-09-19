const express = require('express');
const {authMiddleware, authorizeRoles} = require('../Middleware/authMiddleware')

const {registerUser, loginUser , getAllUser, deletedUser} = require('../Controllers/userController')

const route = express.Router();

route.post('/register', registerUser);
route.post('/login',loginUser)
route.get("/allUser", authMiddleware, getAllUser);
route.delete("/:id", authMiddleware, authorizeRoles("admin"), deletedUser);


module.exports = route;