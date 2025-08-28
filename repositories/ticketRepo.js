const Ticket = require("../models/tickets");
const {
  alignAllTickets,
  alignSingleTicket,
} = require("../services/ticketService");

const getAllTickets = async () => {
  try {
    const data = await Ticket.findAll({ order: [["id", "ASC"]] });
    const tickets = alignAllTickets(data);
    return tickets;
  } catch (error) {
    return error;
  }
};

const getTicketById = async (id) => {
  try {
    const ticket = await Ticket.findByPk(id);
    if (!ticket) return null;
    const data = alignSingleTicket(ticket);
    return data;
  } catch (error) {
    return error;
  }
};

const createNewTicket = async (data) => {
  try {
    return await Ticket.create(data);
  } catch (error) {
    return error;
  }
};

const editTicket = async (data, id) => {
  try {
    const result = await Ticket.update(
      { ...data },
      {
        where: { id: id },
      }
    );
    return result;
  } catch (error) {
    return error;
  }
};

module.exports = { getAllTickets, getTicketById, createNewTicket, editTicket };
