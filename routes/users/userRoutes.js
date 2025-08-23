const express = require("express");
const router = express.Router();
const {
    getUsers,
    getUserById,
    createUser,
    loginUser
} = require('../../controllers/users/userController');
const { jwtHandler, verifyRoles } = require('../../middleware/jwtHandler');


// Protect user resource routes with JWT
router.get('/', jwtHandler, getUsers);
router.get('/:id', jwtHandler, getUserById);
router.post('/', createUser); // Not protected
router.post('/login', loginUser); // Not protected

module.exports = router;