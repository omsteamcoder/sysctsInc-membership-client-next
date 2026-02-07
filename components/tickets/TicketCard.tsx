import { ChevronRight, Sparkles } from "lucide-react";
import { getPriorityConfig, getStatusConfig } from "@/lib/ticket-config";
import { Ticket } from "@/lib/api";

export const TicketCard = ({ 
  ticket, 
  onClick, 
  isSelected 
}: { 
  ticket: Ticket; 
  onClick: () => void; 
  isSelected: boolean;
}) => {
  const status = getStatusConfig(ticket.status);
  const priority = getPriorityConfig(ticket.priority);
  
  return (
    <div
      onClick={onClick}
      className={`group bg-white dark:bg-gray-800 p-4 rounded-2xl transition-all cursor-pointer border-2 ${
        isSelected
          ? 'border-indigo-500 shadow-xl shadow-indigo-100 dark:shadow-indigo-900/20'
          : 'border-transparent hover:border-gray-200 dark:hover:border-gray-700 shadow-sm hover:shadow-md'
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${status.color}`}>
            {status.icon}
          </div>
          <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${priority.color}`}>
            {priority.icon}
          </div>
        </div>
        <span className="text-[10px] font-bold text-gray-400">
          #{ticket.id}
        </span>
      </div>
      
      <h4 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">
        {ticket.subject}
      </h4>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
        {ticket.description}
      </p>
      
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold text-gray-400">
          {new Date(ticket.created_at).toLocaleDateString()}
        </span>
        <div className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-bold">
          View <ChevronRight size={10} />
        </div>
      </div>
    </div>
  );
};
