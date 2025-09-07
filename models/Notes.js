const { DataTypes } = require("sequelize");
const sequelize = require("../config/orm");
const Deal = require("./Deals");
const Lead = require("./Leads");
const Ticket = require("./tickets");
const Company = require("./Companies");

const Note = sequelize.define("Note", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    unique: true,
    autoIncrement: true,
  },
  content: DataTypes.STRING,
  lead_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: Lead,
      key: "id",
    },
  },
  company_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: Company,
      key: "company_id",
    },
  },
  deal_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: Deal,
      key: "deal_id",
    },
  },
  ticket_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: Ticket,
      key: "id",
    },
  },
});

module.exports = Note;
