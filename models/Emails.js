const { DataTypes } = require("sequelize");
const sequelize = require("../config/orm");
const Deal = require("./Deals");
const Lead = require("./Leads");
const Ticket = require("./tickets");
const Company = require("./Companies");

const Email = sequelize.define("Email", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
    autoIncrement: true,
    unique: true,
  },
  sender_id: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  recipients: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cc_recipients: DataTypes.STRING,
  bcc_recipients: DataTypes.STRING,
  subject: DataTypes.STRING,
  body_text: DataTypes.STRING,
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
      key: "id",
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

module.exports = Email;
