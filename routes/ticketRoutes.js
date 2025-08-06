const express = require("express");
const ticketRouter = express.Router();
const ticketController = require("../controllers/ticketController");

ticketRouter.get("/", ticketController.getAllTickets);
ticketRouter.get("/:id", ticketController.getTicketById);
ticketRouter.post("/create", ticketController.createNewTicket);
ticketRouter.put("/edit/:id", ticketController.editTicketDetails);

module.exports = ticketRouter;
