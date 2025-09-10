const sequelize = require("../config/orm");
const { DataTypes } = require("sequelize");
const User = require("./Users");

const Lead = sequelize.define(
    "Lead",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        firstName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        lastName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: { isEmail: true },
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        jobTitle: {
            type: DataTypes.STRING,
        },
        createdAt: {
            type: DataTypes.DATEONLY,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        contactOwner: {
            type: DataTypes.STRING,
            allowNull: false,
            references: {
                model: User,
                key: "userId",
            },
        },
        leadStatus: {
            type: DataTypes.ENUM("New", "InProgress", "Open","Qualified"),
            allowNull: false,
            defaultValue: "New",
        },
    },
    {
        tableName: "leads",
        timestamps: true,
    }
);
Lead.belongsTo(User, { foreignKey: "contactOwner" });
module.exports = Lead;
