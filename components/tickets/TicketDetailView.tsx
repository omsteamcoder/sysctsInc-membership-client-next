import {
  Calendar,
  ChevronLeft,
  Clock,
  FileText,
  Paperclip,
  Send,
  Tag,
  X,
  MoreHorizontal,
  PaperclipIcon
} from "lucide-react";
import { getPriorityConfig, getStatusConfig } from "@/lib/ticket-config";
import { ChatMessage } from "./ChatMessage";

export const TicketDetailView = ({
  ticket,
  comments,
  newComment,
  newCommentFiles,
  onCommentChange,
  onCommentFilesChange,
  onAddComment,
  onBack,
  currentUser,
  commentInputRef,
  messagesEndRef,
}: any) => {
  const status = getStatusConfig(ticket.status);
  const priority = getPriorityConfig(ticket.priority);
    console.log(ticket);
    
  // Auto-expand textarea logic
  const handleTextareaInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onCommentChange(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 150)}px`;
  };

  return (
    <div className="flex flex-col h-[calc(100vh-100px)] md:h-[calc(100vh-140px)] bg-white dark:bg-gray-950 rounded-2xl md:border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
      
      {/* --- Minimalist Professional Header --- */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className="flex items-center gap-3 min-w-0">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors text-gray-500">
            <ChevronLeft size={20} />
          </button>
          <div className="flex flex-col min-w-0">
            <h2 className="text-sm md:text-base font-bold text-gray-900 dark:text-gray-100 truncate">
              {ticket.subject}
            </h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] font-mono text-gray-400">#{ticket.id}</span>
              <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700" />
              <div className={`flex items-center gap-1 text-[10px] font-bold uppercase ${status.textColor}`}>
                {ticket.status}
              </div>
            </div>
          </div>
        </div>
        <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* --- Main Content Area --- */}
      <div className="flex-1 overflow-y-auto bg-gray-50/30 dark:bg-gray-950/30 no-scrollbar">
        <div className="max-w-4xl mx-auto px-4 py-6 space-y-8">
          
          {/* Original Problem Description (Styled as a System Message) */}
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center shrink-0">
              <FileText size={16} className="text-indigo-600 dark:text-indigo-400" />
            </div>
            <div className="space-y-2 flex-1">
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-bold text-gray-900 dark:text-gray-100">Original Request</span>
                <span className="text-[10px] text-gray-400">{new Date(ticket.created_at).toLocaleString()}</span>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                {ticket.description}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-100 dark:border-gray-800" /></div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold text-gray-400"><span className="bg-gray-50 dark:bg-gray-950 px-2">Conversation Started</span></div>
          </div>

          {/* Chat Messages */}
          <div className="space-y-6">
            {comments.map((comment: any) => (
              <ChatMessage key={comment.id} comment={comment} isOwn={comment.user_id === currentUser?.id} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* --- Professional Unified Input Bar --- */}
      <div className="p-4 bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-4xl mx-auto">
          
          {/* Files Tray */}
          {newCommentFiles.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3 animate-in fade-in slide-in-from-bottom-2">
              {newCommentFiles.map((file: any) => (
                <div key={file.id} className="group flex items-center gap-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-3 py-1.5 rounded-full">
                  <Paperclip size={12} className="text-indigo-500" />
                  <span className="text-[11px] font-medium max-w-[120px] truncate">{file.file.name}</span>
                  <button onClick={() => onCommentFilesChange(newCommentFiles.filter((f: any) => f.id !== file.id))} className="text-gray-400 hover:text-rose-500">
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="relative flex items-center group">
            <div className="absolute left-3 bottom-[11px] z-10 flex items-center gap-1">
              <label className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg cursor-pointer transition-all">
                <PaperclipIcon size={18} />
                <input type="file" multiple className="hidden" onChange={(e) => {
                   const files = Array.from(e.target.files || []).map(f => ({ id: Math.random().toString(), file: f }));
                   onCommentFilesChange([...newCommentFiles, ...files]);
                }} />
              </label>
            </div>

            <textarea
              ref={commentInputRef}
              value={newComment}
              onChange={handleTextareaInput}
              placeholder="Reply to ticket..."
              rows={1}
              className="w-full bg-gray-50 dark:bg-gray-900 text-sm border-gray-200 dark:border-gray-800 rounded-2xl pl-12 pr-14 py-3 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white dark:focus:bg-gray-900 transition-all resize-none overflow-y-auto leading-relaxed"
              style={{ minHeight: '46px' }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  onAddComment();
                }
              }}
            />

            <div className="absolute right-2 bottom-[7px]">
              <button
                onClick={onAddComment}
                disabled={!newComment.trim() && newCommentFiles.length === 0}
                className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm disabled:opacity-30 transition-all"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-2 px-1">
             <div className="flex gap-3">
                <span className="text-[10px] text-gray-400 flex items-center gap-1">
                  <Clock size={10} /> Avg. response: 2h
                </span>
             </div>
             <span className="text-[10px] text-gray-400 font-medium hidden md:block">
               Return ↵ to send
             </span>
          </div>
        </div>
      </div>
    </div>
  );
};