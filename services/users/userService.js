
const userRepository = require('../../repositories/users/userRepository');
const { hashPassword } = require('../authService');

const getAllUsers = async () => {
    return await userRepository.findAll();
};

const getUserById = async (id) => {
    return await userRepository.findById(id);
};

const getUserByEmail = async (email) => {
    return await userRepository.findByEmail(email);
};

const createUser = async (userData) => {
    // Hash the password before saving
    if (userData.password) {
        userData.password = hashPassword(userData.password);
    }
    return await userRepository.createUser(userData);
};

module.exports = {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser
};
