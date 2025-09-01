const sequelize = require('../config/orm');
const { DataTypes } = require('sequelize');

const Lead = sequelize.define("Lead", {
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
  },
  leadStatus: {
    type: DataTypes.ENUM(
        "New",
        "inprogress",
        "opened"
    ), 
    allowNull: false,
    defaultValue: "New",
  },
}, {
  tableName: "leads",
  timestamps: true,
});

module.exports = Lead;
