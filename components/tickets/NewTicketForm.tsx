import { FileUploadArea } from "./FileUploadArea";
import { Sparkles, Send, Loader2 } from "lucide-react";

export const NewTicketForm = ({
  data,
  files,
  onChange,
  onFilesChange,
  onSubmit,
  onCancel,
  submitting,
}: any) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
      <div className="p-6 border-b border-gray-50 dark:border-gray-700 bg-gradient-to-r from-indigo-50/50 to-white dark:from-indigo-900/10 dark:to-gray-800">
        <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          New Support Request
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Our AI assistant will help route your request
        </p>
      </div>

      <div className="p-6 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto">
        <div>
          <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
            Subject <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Briefly describe your issue..."
            className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 transition-all"
            value={data.subject}
            onChange={(e) => onChange({ ...data, subject: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
              Category
            </label>
            <select
              className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500"
              value={data.category}
              onChange={(e) => onChange({ ...data, category: e.target.value })}
            >
              <option value="GENERAL">General</option>
              <option value="TECHNICAL">Technical</option>
              <option value="BILLING">Billing</option>
              <option value="ACCOUNT">Account</option>
              <option value="FEATURE">Feature Request</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
              Priority
            </label>
            <select
              className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500"
              value={data.priority}
              onChange={(e) => onChange({ ...data, priority: e.target.value })}
            >
              <option value="LOW">Low</option>
              <option value="NORMAL">Normal</option>
              <option value="HIGH">High</option>
              <option value="URGENT">Urgent</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
            Description
          </label>
          <textarea
            rows={4}
            placeholder="Provide detailed information about your issue..."
            className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
            value={data.description}
            onChange={(e) => onChange({ ...data, description: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
            Attachments (Optional)
          </label>
          <FileUploadArea
            files={files}
            onFilesSelect={(newFiles) => {
              // Merge files and store original File objects
              const allFiles = [...files, ...newFiles];
              onFilesChange(allFiles);
            }}
            onFileRemove={(id) =>
              onFilesChange(files.filter((f: { id: string }) => f.id !== id))
            }
            maxFiles={5}
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={onCancel}
            className="flex-1 py-3.5 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-bold text-xs uppercase tracking-wider hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={onSubmit}
            disabled={submitting || !data.subject.trim()}
            className="flex-[2] py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs uppercase tracking-wider hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {submitting ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Send size={16} />
            )}
            Submit Ticket
          </button>
        </div>
      </div>
    </div>
  );
};
