const { SLA_MINUTES } = require("../constants/ticketConstants");

const calculateTicketMeta = (ticket) => {
  const now = new Date();

  // End time
  const endTime =
    ticket.status === "resolved" && ticket.resolvedAt
      ? ticket.resolvedAt
      : now;

  // Age in minutes
  const ageMinutes = Math.floor(
    (endTime - new Date(ticket.createdAt)) / (1000 * 60)
  );

  // SLA Target
  const slaTarget = SLA_MINUTES[ticket.priority];

  // Breach check
  const slaBreached = ageMinutes > slaTarget;

  return {
    ageMinutes,
    slaBreached,
  };
};

module.exports = {
  calculateTicketMeta,
};