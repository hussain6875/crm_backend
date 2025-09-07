const { DataTypes } = require("sequelize");
const sequelize = require("../config/orm");
const Deal = require("./Deals");
const Lead = require("./Leads");
const Company = require("./Companies");
const Ticket = require("./tickets");
const User = require("./Users");

const Call = sequelize.define("Call", {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  },
  connected_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: User,
      key: "user_id",
    },
  },
  outcome: {
    type: DataTypes.ENUM("Answered", "Missed"),
    allowNull: false,
  },
  call_time: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  note: {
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

Call.belongsTo(User, {
  foreignKey: "connected_id",
  as: "connectedUser",
});
User.hasMany(Call, {
  foreignKey: "connected_id",
  as: "calls",
});

module.exports = Call;
