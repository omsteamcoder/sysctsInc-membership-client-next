import { ArrowUp, MessageSquareMore } from "lucide-react";

export const EmptyState = () => (
  <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border-2 border-dashed border-gray-200 dark:border-gray-700 text-center">
    <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
      <MessageSquareMore className="text-gray-300" size={36} />
    </div>
    <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-1">
      Select a Ticket
    </h3>
    <p className="text-xs text-gray-500 mb-4">
      Choose a ticket from the list to view conversation and details.
    </p>
    <div className="inline-flex items-center gap-2 text-[10px] font-bold text-gray-400">
      <ArrowUp className="w-3 h-3" />
      Click on any ticket to begin
    </div>
  </div>
);