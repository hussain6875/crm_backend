const { DataTypes } = require("sequelize");
const sequelize = require("../config/orm");

const Lead = sequelize.define("Lead", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
    autoIncrement: true,
    unique: true,
  },
});

module.exports = Lead;