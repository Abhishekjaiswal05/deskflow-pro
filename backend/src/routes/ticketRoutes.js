const express = require("express");

const {
  createTicket,
  getTickets,
  updateTicketStatus,
  deleteTicket,
  getTicketStats,
} = require("../controllers/ticketController");

const router = express.Router();

// STATS
router.get("/stats", getTicketStats);

// GET + CREATE
router.route("/").get(getTickets).post(createTicket);

// UPDATE
router.patch("/:id", updateTicketStatus);

// DELETE
router.delete("/:id", deleteTicket);

module.exports = router;