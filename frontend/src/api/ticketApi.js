import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});


// GET ALL TICKETS
export const getTickets = async (filters = {}) => {
  const response = await API.get("/tickets", {
    params: filters,
  });

  return response.data;
};


// CREATE TICKET
export const createTicket = async (ticketData) => {
  const response = await API.post(
    "/tickets",
    ticketData
  );

  return response.data;
};


// UPDATE STATUS
export const updateTicketStatus = async (
  id,
  status
) => {
  const response = await API.patch(
    `/tickets/${id}`,
    { status }
  );

  return response.data;
};


// DELETE TICKET
export const deleteTicket = async (id) => {
  const response = await API.delete(
    `/tickets/${id}`
  );

  return response.data;
};


// GET STATS
export const getTicketStats = async () => {
  const response = await API.get(
    "/tickets/stats"
  );

  return response.data;
};