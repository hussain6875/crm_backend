const { DataTypes } = require("sequelize");
const sequelize = require("../config/orm");

const Attachment = sequelize.define("Attachment", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    unique: true,
    allowNull: false,
  },
  file_name: DataTypes.STRING,
  file_url: DataTypes.STRING,
  file_type: DataTypes.STRING,
});
