const { DataTypes } = require("sequelize");
const sequelize = require("../config/orm");
const Deal = require("./Deals");
const Lead = require("./Leads");
const Ticket = require("./Tickets");
const Company = require("./Companies");

const Meeting = sequelize.define("Meeting", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
    autoIncrement: true,
    unique: true,
  },
  title: DataTypes.STRING,
  start_date: DataTypes.STRING,
  start_time: DataTypes.STRING,
  end_time: DataTypes.STRING,
  location: DataTypes.STRING,
  note: DataTypes.STRING,
  meeting_attendees: DataTypes.INTEGER,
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

module.exports = Meeting;
