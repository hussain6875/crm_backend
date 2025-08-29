const { DataTypes } = require("sequelize");
const sequelize = require("../config/orm");
// const User = require("./Users");
const Deal = require("./Deals");

const Ticket = sequelize.define(
  "Ticket",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      unique: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: DataTypes.STRING,
    ticket_status: {
      type: DataTypes.ENUM(
        "new",
        "waiting on us",
        "waiting on contact",
        "closed"
      ),
      allowNull: false,
      defaultValue: "new",
    },
    source: {
      type: DataTypes.ENUM("phone", "chat", "email"),
      allowNull: false,
    },
    priority: {
      type: DataTypes.ENUM("low", "medium", "high", "critical"),
    },
    created_date: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    owner: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    deal_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Deal,
        key: "deal_id",
      },
    },
  },
  {
    timestamps: false,
  }
);

// Ticket.belongsTo(User, { foreignKey: "ticket_owner_id" });
// User.hasMany(Ticket, { foreignKey: "ticket_owner_id" });

Ticket.belongsTo(Deal, { foreignKey: "deal_id" });
Deal.hasMany(Ticket, { foreignKey: "deal_id" });

module.exports = Ticket;
