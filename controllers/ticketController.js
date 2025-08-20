const ticketRepo = require("../repositories/ticketRepo");

const getAllTickets = async (req, res, next) => {
  try {
    const tickets = await ticketRepo.getAllTickets();
    res.status(200).json(tickets);
  } catch (error) {
    next(error);
  }
};

const getTicketById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const ticket = await ticketRepo.getTicketById(id);
    if (ticket) {
      res.status(200).json(ticket);
    } else {
      res.status(400).json({ success: false, message: "Invalid Ticket." });
    }
  } catch (error) {
    next(error);
  }
};

const createNewTicket = async (req, res, next) => {
  try {
    const data = req.body;
    const result = await ticketRepo.createNewTicket(data);
    res
      .status(201)
      .json({ message: "Ticket created successfully", data: result });
  } catch (error) {
    next(error);
  }
};

const editTicketDetails = async (req, res, next) => {
  try {
    const data = req.body;
    const id = req.params.id;
    const result = await ticketRepo.editTicket(data, id);
    console.log("Update result:", result);
    if (result[0] === 0) {
      return res.status(400).json({ message: "Something Error." });
    }
    res.status(200).json({ message: "updated successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllTickets,
  getTicketById,
  createNewTicket,
  editTicketDetails,
};
