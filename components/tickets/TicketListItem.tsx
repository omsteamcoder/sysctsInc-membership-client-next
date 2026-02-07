import { getStatusConfig } from "@/lib/ticket-config";
import { Ticket } from "@/lib/api";

export const TicketListItem = ({
  ticket,
  onClick,
  isSelected,
}: {
  ticket: Ticket;
  onClick: () => void;
  isSelected: boolean;
}) => {
  const status = getStatusConfig(ticket.status);

  return (
    <div
      onClick={onClick}
      className={`group bg-white dark:bg-gray-800 p-4 rounded-2xl transition-all cursor-pointer border ${
        isSelected
          ? "border-indigo-500 bg-gradient-to-r from-indigo-50/50 to-white dark:from-indigo-900/10 dark:to-gray-800"
          : "border-gray-100 dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center ${status.color}`}
        >
          {status.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-bold text-gray-900 dark:text-white truncate">
              {ticket.subject}
            </h4>
            <span className="text-[10px] font-bold text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">
              #{ticket.id}
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
            {ticket.description}
          </p>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-semibold text-gray-400">
            {new Date(ticket.created_at).toLocaleDateString()}
          </div>
          <div className="text-[9px] font-bold text-indigo-600">
            {ticket.priority}
          </div>
        </div>
      </div>
    </div>
  );
};
