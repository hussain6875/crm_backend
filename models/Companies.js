const { DataTypes } = require("sequelize");
const sequelize = require("../config/orm");

const Company = sequelize.define(
    "Company",
    {
        company_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            unique: true,
            autoIncrement: true,
            allowNull: false,
        },
        name: DataTypes.STRING,
    },
    { timestamps: false, tableName: "companies" }
);

module.exports = Company;
