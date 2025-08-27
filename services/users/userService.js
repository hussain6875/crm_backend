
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

const updatePassword = async (email, newPassword) => {
    // Hash the new password before saving
    const hashedPassword = hashPassword(newPassword);
    // Update the user's password in the database
    return await userRepository.updatePasswordByEmail(email, hashedPassword);
};

module.exports = {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updatePassword
};
