const express = require("express");
const router = express.Router();
const {
    getUsers,
    getUserById,
    createUser,
    loginUser,
    resetPassword,
    validateEmail
} = require('../../controllers/users/userController');
const { jwtHandler} = require('../../middleware/jwtHandler');


// Protect user resource routes with JWT
router.get('/', jwtHandler, getUsers);//jwt handler for token verification
router.get('/:id', jwtHandler, getUserById);//jwt handler for token verification
router.post('/register', createUser); // Not protected
router.post('/login', loginUser); // Not protected
router.post('/reset-password',resetPassword);//Not protected
router.post('/forgot-password',validateEmail);//NOt protected

module.exports = router;