import {
  uploadFile,
  validateFile,
  type UploadedFile,
} from "@/lib/image-upload";
import { FileText, Upload } from "lucide-react";
import { toast } from "react-hot-toast";
import { useRef, useState } from "react";
import { ImagePreview } from "./ImagePreview";

export const FileUploadArea = ({
  files,
  onFilesSelect,
  onFileRemove,
  maxFiles = 5,
}: {
  files: UploadedFile[];
  onFilesSelect: (newFiles: UploadedFile[]) => void;
  onFileRemove: (id: string) => void;
  maxFiles?: number;
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = async (selectedFiles: FileList) => {
    const newFiles: UploadedFile[] = [];

    for (
      let i = 0;
      i < Math.min(selectedFiles.length, maxFiles - files.length);
      i++
    ) {
      const file = selectedFiles[i];
      const error = validateFile(file);
      if (error) {
        toast.error(`"${file.name}": ${error}`);
        continue;
      }

      try {
        // Create uploaded file object with original File
        const uploadedFile: UploadedFile = {
          id: `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          url: URL.createObjectURL(file), // Local preview URL
          name: file.name,
          type: file.type,
          size: file.size,
          originalFile: file, // Store original File object
        };
        newFiles.push(uploadedFile);
      } catch (error) {
        toast.error(`Failed to process ${file.name}`);
      }
    }

    if (newFiles.length > 0) {
      onFilesSelect([...files, ...newFiles]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="space-y-3">
      <div
        className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
          isDragging
            ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20"
            : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-xl flex items-center justify-center mx-auto mb-3">
          <Upload className="text-indigo-600 dark:text-indigo-400" size={24} />
        </div>
        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
          Drop files here or click to upload
        </p>
        <p className="text-xs text-gray-500">
          Supports images (JPG, PNG, GIF, WEBP) and PDF up to 5MB
        </p>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.pdf"
          className="hidden"
          onChange={(e) => e.target.files && handleFileSelect(e.target.files)}
        />
      </div>

      {files.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
              Attachments ({files.length}/{maxFiles})
            </span>
            {files.length >= maxFiles && (
              <span className="text-xs text-amber-600 font-semibold">
                Maximum {maxFiles} files reached
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {files.map((file) => (
              <ImagePreview
                key={file.id}
                file={file}
                onRemove={() => onFileRemove(file.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
