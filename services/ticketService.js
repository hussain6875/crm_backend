const moment = require("moment");

const alignAllTickets = (tickets) => {
  const allData = tickets.map((ticket) => {
    return {
      id: ticket.id,
      name: ticket.name,
      description: ticket.description,
      status: ticket.ticket_status,
      source: ticket.source,
      priority: ticket.priority,
      owner: ticket.owner,
      deal_id: ticket.deal_id,
      createdDate: moment(ticket.created_date).format("MMMM D, YYYY h:mm A"),
    };
  });
  return allData;
};

const alignSingleTicket = (ticket) => {
  return {
    id: ticket.id,
    name: ticket.name,
    description: ticket.description,
    status: ticket.ticket_status,
    source: ticket.source,
    priority: ticket.priority,
    owner: ticket.owner,
    deal_id: ticket.deal_id,
    createdDate: moment(ticket.created_date).format("MMMM D, YYYY h:mm A"),
  };
};

module.exports = { alignAllTickets, alignSingleTicket };
