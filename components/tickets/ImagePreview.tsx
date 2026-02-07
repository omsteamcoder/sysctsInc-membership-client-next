import { FileText, X } from "lucide-react";
import { uploadFile, validateFile, type UploadedFile } from "@/lib/image-upload";

export const ImagePreview = ({ file, onRemove }: { file: UploadedFile; onRemove: () => void }) => {
  return (
    <div className="relative group rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
      <div className="aspect-square w-full relative">
        {file.type.startsWith('image/') ? (
          <img
            src={file.url}
            alt={file.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
            <FileText className="w-12 h-12 text-gray-400" />
          </div>
        )}
        <button
          onClick={onRemove}
          className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
        >
          <X size={14} />
        </button>
      </div>
      <div className="p-2">
        <p className="text-xs font-semibold truncate text-gray-700 dark:text-gray-300">
          {file.name}
        </p>
        <p className="text-[10px] text-gray-500">
          {(file.size / 1024).toFixed(1)} KB
        </p>
      </div>
    </div>
  );
};
