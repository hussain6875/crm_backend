const express = require("express");
const ticketRouter = express.Router();
const ticketController = require("../controllers/ticketController");
const { jwtHandler } = require("../middleware/jwtHandler");

ticketRouter.get("/", jwtHandler, ticketController.getAllTickets);
ticketRouter.get("/:id", jwtHandler, ticketController.getTicketById);
ticketRouter.post("/create", jwtHandler, ticketController.createNewTicket);
ticketRouter.put("/edit/:id", jwtHandler, ticketController.editTicketDetails);

module.exports = ticketRouter;
