import { Download, FileText } from "lucide-react";
import { TicketComment } from "@/lib/api";

export const ChatMessage = ({ 
  comment, 
  isOwn 
}: { 
  comment: TicketComment & { user_name?: string; user_avatar?: string };
  isOwn: boolean;
}) => {
  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[85%] ${isOwn ? 'ml-auto' : ''}`}>
        <div className="flex items-center gap-2 mb-1">
          {!isOwn && (
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">
                {comment.user_name?.[0] || 'S'}
              </span>
            </div>
          )}
          <span className="text-[10px] font-semibold text-gray-500">
            {isOwn ? 'You' : comment.user_name || 'Support Agent'}
          </span>
          <span className="text-[9px] text-gray-400">
            {new Date(comment.created_at).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </span>
        </div>
        <div
          className={`rounded-2xl p-4 ${
            isOwn
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-br-none'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-none'
          }`}
        >
          <p className="text-sm leading-relaxed">{comment.comment}</p>
          
          {comment.attachments && comment.attachments.length > 0 && (
            <div className="mt-3 space-y-2">
              {comment.attachments.map((attachment, index) => (
                <div
                  key={index}
                  className={`rounded-lg overflow-hidden border ${
                    isOwn
                      ? 'border-white/30 bg-white/10'
                      : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'
                  }`}
                >
                  {attachment.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
                    <img
                      src={attachment}
                      alt={`Attachment ${index + 1}`}
                      className="w-full h-32 object-cover cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() => window.open(attachment, '_blank')}
                    />
                  ) : (
                    <div className="p-3 flex items-center gap-3">
                      <FileText className="w-8 h-8 text-gray-400" />
                      <div className="flex-1">
                        <p className="text-xs font-semibold truncate">
                          Document {index + 1}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          Click to download
                        </p>
                      </div>
                      <a
                        href={attachment}
                        download
                        className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <Download size={14} />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};