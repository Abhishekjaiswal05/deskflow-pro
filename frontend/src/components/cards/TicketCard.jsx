import slaRemaining from "../../utils/slaRemaining";
import { motion } from "framer-motion";
import formatTime from "../../utils/formatTime";
const TicketCard = ({
  ticket,
  onMove,
  onDelete,
}) => {

  // Next status logic
  const getNextStatus = () => {
    switch (ticket.status) {
      case "open":
        return "in_progress";

      case "in_progress":
        return "resolved";

      case "resolved":
        return "closed";

      default:
        return null;
    }
  };

  const nextStatus = getNextStatus();
  const priorityColors = {
    low: "bg-gray-600",
    medium: "bg-blue-600",
    high: "bg-orange-600",
    urgent: "bg-red-600",
  };
  return (
    <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{
    scale: 1.02,
  }}
  transition={{
    duration: 0.2,
  }}
  className="bg-slate-900 p-4 rounded-xl border border-slate-700 shadow-lg"
>

      {/* Subject */}
      <h3 className="font-semibold text-lg">
        {ticket.subject}
      </h3>

      {/* Email */}
      <p className="text-sm text-slate-400 mt-2">
        {ticket.customerEmail}
      </p>

      {/* Priority + Age */}
      <div className="flex items-center justify-between mt-4">

        <span
          className={`text-xs px-2 py-1 rounded-full ${priorityColors[ticket.priority]
            }`}
        >
          {ticket.priority.toUpperCase()}
        </span>

        <span className="text-xs text-slate-400">
          {formatTime(ticket.ageMinutes)}
        </span>
      </div>

      <div className="text-xs text-cyan-400 mt-2">
  ⏳ {
    slaRemaining(
      ticket.priority,
      ticket.ageMinutes
    )
  }
</div>

      {/* SLA */}
      {ticket.slaBreached && (
        <div className="mt-3 text-red-400 text-sm font-semibold">
          ⚠ SLA Breached
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 mt-4">

        {/* Move Button */}
        {nextStatus && (
          <button
            onClick={() =>
              onMove(ticket._id, nextStatus)
            }
            className="bg-green-600 hover:bg-green-700 hover:scale-105 transition-all duration-200 px-3 py-2 rounded-lg text-sm"
          >
            Move
          </button>
        )}

        {/* Delete */}
        <button
          onClick={() => onDelete(ticket._id)}
          className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg text-sm"
        >
          Delete
        </button>

      </div>
    </motion.div>
  );
};

export default TicketCard;