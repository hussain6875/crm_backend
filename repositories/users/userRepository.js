const User = require('../../models/Users');

const findAll = async () => {
    return await User.findAll();
};

const findById = async (id) => {
    return await User.findByPk(id);
};

const findByEmail = async (email) => {
    return await User.findOne({ where: { email } });
};

const createUser = async (userData) => {

    return await User.create(userData);
};
const updatePasswordByEmail = async (email, hashedPassword) => {
    return await User.update(
        { password: hashedPassword },
        { where: { email } }
    );
};


module.exports = {
    findAll,
    findById,
    findByEmail,
    createUser,
    updatePasswordByEmail
};
