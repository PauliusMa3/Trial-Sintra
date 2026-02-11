import { useState, useRef, ChangeEvent } from "react";
import { cn } from "../utils/cn";

interface ImageFile {
  file: File;
  preview: string;
  id: string;
}

interface ImageUploadProps {
  onImagesChange: (files: File[]) => void;
  maxImages?: number;
  maxSizeMB?: number;
  error?: string;
}

const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const DEFAULT_MAX_SIZE_MB = 5;

export function ImageUpload({
  onImagesChange,
  maxImages = 3,
  maxSizeMB = DEFAULT_MAX_SIZE_MB,
  error,
}: ImageUploadProps) {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [uploadError, setUploadError] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadError("");

    if (images.length + files.length > maxImages) {
      setUploadError(`Maximum ${maxImages} images allowed`);
      return;
    }

    const validFiles: ImageFile[] = [];
    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setUploadError(
          `Invalid file type: ${file.name}. Allowed: JPEG, PNG, WebP`
        );
        continue;
      }

      const sizeMB = file.size / (1024 * 1024);
      if (sizeMB > maxSizeMB) {
        setUploadError(
          `${file.name} is too large (${sizeMB.toFixed(1)}MB). Max: ${maxSizeMB}MB`
        );
        continue;
      }

      const preview = URL.createObjectURL(file);
      validFiles.push({
        file,
        preview,
        id: `${file.name}-${Date.now()}-${Math.random()}`,
      });
    }

    if (validFiles.length > 0) {
      const newImages = [...images, ...validFiles];
      setImages(newImages);
      onImagesChange(newImages.map((img) => img.file));
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeImage = (id: string) => {
    const imageToRemove = images.find((img) => img.id === id);
    if (imageToRemove) {
      URL.revokeObjectURL(imageToRemove.preview);
    }

    const newImages = images.filter((img) => img.id !== id);
    setImages(newImages);
    onImagesChange(newImages.map((img) => img.file));
    setUploadError("");
  };

  return (
    <div className="space-y-4">
      {images.length < maxImages && (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept={ALLOWED_TYPES.join(",")}
            multiple
            onChange={handleFileChange}
            className="hidden"
            id="image-upload"
          />
          <label
            htmlFor="image-upload"
            className={cn(
              "flex flex-col items-center justify-center",
              "w-full px-4 py-6 border-2 border-dashed rounded-md",
              "cursor-pointer transition-colors",
              "hover:border-blue-400 hover:bg-blue-50",
              error || uploadError
                ? "border-red-300 bg-red-50"
                : "border-gray-300"
            )}
          >
            <svg
              className="w-8 h-8 text-gray-400 mb-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-sm text-gray-600">
              Click to upload product images
            </span>
            <span className="text-xs text-gray-500 mt-1">
              JPEG, PNG, WebP (max {maxSizeMB}MB each, up to {maxImages}{" "}
              images)
            </span>
          </label>
        </div>
      )}

      {(uploadError || error) && (
        <p className="text-sm text-red-500">{uploadError || error}</p>
      )}

      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-4">
          {images.map((image) => (
            <div
              key={image.id}
              className="relative group aspect-square rounded-md overflow-hidden border border-gray-200"
            >
              <img
                src={image.preview}
                alt={image.file.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all">
                <button
                  type="button"
                  onClick={() => removeImage(image.id)}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  title="Remove image"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1 truncate">
                {image.file.name}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
