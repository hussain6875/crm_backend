const { DataTypes } = require("sequelize");
const sequelize = require("../config/orm");
const Lead = require("./Leads");
const Company = require("./Companies");
const Deal = require("./Deals");
const Ticket = require("./Tickets");

const File = sequelize.define("File", {
  filename: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  filepath: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  filetype: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  image: {
    type: DataTypes.STRING,
    allowNull: false,
  },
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

module.exports = File;

