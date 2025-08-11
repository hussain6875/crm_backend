const { DataTypes } = require("sequelize");
const sequelize = require("../config/orm");

const Company = sequelize.define("Company", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    unique: true,
    autoIncrement: true,
    allowNull: false,
  },
});

module.exports = Company;
