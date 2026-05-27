import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import ExportButton from "../components/ui/ExportButton";
import Navbar from "../components/ui/Navbar";
import ConfirmModal from "../components/ui/ConfirmModal";
import StatsStrip from "../components/stats/StatsStrip";
import Board from "../components/board/Board";
import CreateTicketForm from "../components/forms/CreateTicketForm";
import TicketFilters from "../components/filters/TicketFilters";

import {
    getTickets,
    createTicket,
    updateTicketStatus,
    deleteTicket,
} from "../api/ticketApi";

const Dashboard = () => {

    const [tickets, setTickets] = useState([]);

    const [loading, setLoading] =
        useState(true);

    // Filters
    const [filters, setFilters] = useState({
        search: "",
        priority: "",
        breached: false,
    });

    const [deleteModal, setDeleteModal] =
        useState({
            open: false,
            ticketId: null,
        });

    // Fetch tickets
    const fetchTickets = async () => {
        try {

            setLoading(true);

            const response = await getTickets({
                priority:
                    filters.priority || undefined,

                breached: filters.breached
                    ? true
                    : undefined,
            });

            let filteredTickets =
                response.data;

            // Search filter
            if (filters.search.trim()) {

                filteredTickets =
                    filteredTickets.filter((ticket) =>
                        ticket.subject
                            .toLowerCase()
                            .includes(
                                filters.search.toLowerCase()
                            )
                    );
            }

            setTickets(filteredTickets);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    // Create ticket
    const handleCreateTicket = async (
        ticketData
    ) => {
        try {

            await createTicket(ticketData);

            toast.success(
                "Ticket created successfully"
            );

            fetchTickets();

        } catch (error) {

            toast.error(
                "Failed to create ticket"
            );
        }
    };

    // Move ticket
    const handleMove = async (
        id,
        status
    ) => {
        try {

            await updateTicketStatus(
                id,
                status
            );

            toast.success(
                "Ticket updated"
            );

            fetchTickets();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Update failed"
            );
        }
    };

    // Delete ticket
    const handleDelete = async () => {
        try {

            await deleteTicket(
                deleteModal.ticketId
            );

            toast.success(
                "Ticket deleted"
            );

            setDeleteModal({
                open: false,
                ticketId: null,
            });

            fetchTickets();

        } catch (error) {

            toast.error(
                "Delete failed"
            );
        }
    };

    const openDeleteModal = (id) => {
        setDeleteModal({
            open: true,
            ticketId: id,
        });
    };
    useEffect(() => {
        fetchTickets();
    }, [filters]);

    return (
        <div className="space-y-8">

            <Navbar />

            <div className="flex justify-end">
                <ExportButton tickets={tickets} />
            </div>

            {/* Stats */}
            <StatsStrip />

            {/* Filters */}
            <TicketFilters
                filters={filters}
                setFilters={setFilters}
            />

            {/* Create Ticket */}
            <CreateTicketForm
                onCreate={handleCreateTicket}
            />

            {/* Board */}
            <Board
                tickets={tickets}
                onMove={handleMove}
                onDelete={openDeleteModal}
                loading={loading}
            />

            <ConfirmModal
                isOpen={deleteModal.open}
                title="Delete Ticket"
                message="Are you sure you want to delete this ticket?"
                onConfirm={handleDelete}
                onCancel={() =>
                    setDeleteModal({
                        open: false,
                        ticketId: null,
                    })
                }
            />

        </div>
    );
};

export default Dashboard;