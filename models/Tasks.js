const { DataTypes } = require("sequelize");
const sequelize = require("../config/orm");
const Deal = require("./Deals");
const Lead = require("./Leads");
const Ticket = require("./tickets");
const Company = require("./Companies");

const Task = sequelize.define("Task", {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
    unique: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  due_date: DataTypes.STRING,
  priority: DataTypes.STRING,
  task_type: DataTypes.STRING,
  note: DataTypes.STRING,
  assigned: {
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

module.exports = Task;
