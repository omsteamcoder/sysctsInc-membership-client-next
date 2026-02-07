export interface UploadedFile {
  id: string;
  url: string;
  name: string;
  type: string;
  size: number;
  originalFile?: File; // Add this
}

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "application/pdf",
];

export const validateFile = (file: File): string | null => {
  if (file.size > MAX_FILE_SIZE) {
    return "File size must be less than 5MB";
  }
  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    return "File type not allowed. Allowed: JPG, PNG, GIF, WEBP, PDF";
  }
  return null;
};

export const uploadFile = async (file: File): Promise<UploadedFile> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const result = e.target?.result as string;
      resolve({
        id: `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        url: result,
        name: file.name,
        type: file.type,
        size: file.size,
      });
    };

    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
};
