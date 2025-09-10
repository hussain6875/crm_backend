const User = require('../../models/Users');
const UserDetails = require('../../models/UserDetails');
const sequelize = require('../../config/orm');

const findAll = async () => {
    return await User.findAll({
          attributes: ["userId", "userName", "email"],
    });
};

const findById = async (id) => {
    return await User.findByPk(id);
};

const findByEmail = async (email) => {
    return await User.findOne({ where: { email } });
};

const createUser = async (userData, userDetailsData) => {
    const t = await sequelize.transaction();
    try {
        // 1. Create user
        const user = await User.create(userData, { transaction: t });

        // 2. Add userId to userDetailsData (Sequelize returns userId or id)
        userDetailsData.userId = user.userId || user.id;

        // 3. Create user details
        const userDetails = await UserDetails.create(userDetailsData, { transaction: t });

        await t.commit();
        return { user, userDetails };
    } catch (error) {
        await t.rollback();
        throw error;
    }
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
