const { DataTypes } = require("sequelize");
const sequelize = require("../config/orm");

const Lead = sequelize.define(
  "Lead",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
      unique: true,
    },
    name: DataTypes.STRING,
  },
  {
    timestamps: false,
    tableName: "leads",
  }
);

module.exports = Lead;
