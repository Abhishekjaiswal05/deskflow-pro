import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { getTicketStats } from "../../api/ticketApi";

const StatsStrip = () => {
    const [stats, setStats] = useState(null);

    // Fetch stats
    const fetchStats = async () => {
        try {
            const response = await getTicketStats();

            setStats(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    // Loading state
    if (!stats) {
        return (
            <div className="text-slate-400">
                Loading stats...
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mt-6">

            {/* Total */}
            <motion.div
                whileHover={{
                    scale: 1.03,
                }}
                className="bg-slate-800 p-4 rounded-xl shadow-lg"
            >
                <p className="text-slate-400 text-sm">
                    Total
                </p>

                <h2 className="text-2xl font-bold">
                    {stats.total}
                </h2>
            </motion.div>

            {/* Open */}
            <div className="bg-blue-600 p-4 rounded-xl shadow-lg">
                <p className="text-sm">
                    Open
                </p>

                <h2 className="text-2xl font-bold">
                    {stats.open}
                </h2>
            </div>

            {/* In Progress */}
            <div className="bg-yellow-500 p-4 rounded-xl shadow-lg">
                <p className="text-sm">
                    In Progress
                </p>

                <h2 className="text-2xl font-bold">
                    {stats.in_progress}
                </h2>
            </div>

            {/* Resolved */}
            <div className="bg-green-600 p-4 rounded-xl shadow-lg">
                <p className="text-sm">
                    Resolved
                </p>

                <h2 className="text-2xl font-bold">
                    {stats.resolved}
                </h2>
            </div>

            {/* Closed */}
            <div className="bg-slate-700 p-4 rounded-xl shadow-lg">
                <p className="text-sm">
                    Closed
                </p>

                <h2 className="text-2xl font-bold">
                    {stats.closed}
                </h2>
            </div>

            {/* Breached */}
            <div className="bg-red-600 p-4 rounded-xl shadow-lg">
                <p className="text-sm">
                    Breached
                </p>

                <h2 className="text-2xl font-bold">
                    {stats.breached}
                </h2>
            </div>

        </div>
    );
};

export default StatsStrip;