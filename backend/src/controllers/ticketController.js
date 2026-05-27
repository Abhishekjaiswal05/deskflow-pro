const Ticket = require("../models/Ticket");

const { calculateTicketMeta } = require("../services/slaService");

const {
  isValidTransition,
} = require("../utils/transitionValidator");


// CREATE TICKET
const createTicket = async (req, res) => {
  try {
    const { subject, description, customerEmail, priority } = req.body;

    const ticket = await Ticket.create({
      subject,
      description,
      customerEmail,
      priority,
    });

    res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      data: ticket,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// GET ALL TICKETS
const getTickets = async (req, res) => {
  try {
    const { status, priority, breached } = req.query;

    const filters = {};

    if (status) {
      filters.status = status;
    }

    if (priority) {
      filters.priority = priority;
    }

    const tickets = await Ticket.find(filters).sort({
      createdAt: -1,
    });

    let updatedTickets = tickets.map((ticket) => {
      const meta = calculateTicketMeta(ticket);

      return {
        ...ticket.toObject(),
        ageMinutes: meta.ageMinutes,
        slaBreached: meta.slaBreached,
      };
    });

    if (breached === "true") {
      updatedTickets = updatedTickets.filter(
        (ticket) => ticket.slaBreached
      );
    }

    res.status(200).json({
      success: true,
      count: updatedTickets.length,
      data: updatedTickets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE TICKET STATUS
const updateTicketStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    const valid = isValidTransition(ticket.status, status);

    if (!valid) {
      return res.status(400).json({
        success: false,
        message: `Invalid transition from ${ticket.status} to ${status}`,
      });
    }

    // resolvedAt logic
    if (status === "resolved") {
      ticket.resolvedAt = new Date();
    }

    // Moving back from resolved
    if (
      ticket.status === "resolved" &&
      status === "in_progress"
    ) {
      ticket.resolvedAt = null;
    }

    ticket.status = status;

    await ticket.save();

    res.status(200).json({
      success: true,
      message: "Ticket status updated successfully",
      data: ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// DELETE TICKET
const deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    await ticket.deleteOne();

    res.status(200).json({
      success: true,
      message: "Ticket deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET TICKET STATS
const getTicketStats = async (req, res) => {
  try {
    const tickets = await Ticket.find();

    // Status counts
    const stats = {
      open: 0,
      in_progress: 0,
      resolved: 0,
      closed: 0,

      low: 0,
      medium: 0,
      high: 0,
      urgent: 0,

      breached: 0,
      total: tickets.length,
    };

    tickets.forEach((ticket) => {
      // Status count
      stats[ticket.status]++;

      // Priority count
      stats[ticket.priority]++;

      // SLA check
      const meta = calculateTicketMeta(ticket);

      if (
        meta.slaBreached &&
        ticket.status !== "closed"
      ) {
        stats.breached++;
      }
    });

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// EXPORTS
module.exports = {
  createTicket,
  getTickets,
  updateTicketStatus,
  deleteTicket,
  getTicketStats,
};