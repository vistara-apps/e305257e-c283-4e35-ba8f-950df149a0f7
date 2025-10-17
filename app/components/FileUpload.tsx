'use client';

import { useState, useRef } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface FileUploadProps {
  onImageUpload: (imageUrl: string) => void;
}

export function FileUpload({ onImageUpload }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      handleFile(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setPreview(result);
    };
    reader.readAsDataURL(file);
  };

  const handleContinue = () => {
    if (preview) {
      onImageUpload(preview);
    }
  };

  return (
    <div className="bg-surface rounded-lg p-8 border border-primary/10">
      <h2 className="text-2xl font-semibold text-fg mb-6">Upload Your Image</h2>
      
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          border-2 border-dashed rounded-lg p-12 text-center transition-all
          ${isDragging ? 'border-primary bg-primary/5' : 'border-surface hover:border-primary/50'}
        `}
      >
        {preview ? (
          <div className="space-y-4">
            <div className="relative w-full max-w-md mx-auto aspect-video bg-black rounded-lg overflow-hidden">
              <img 
                src={preview} 
                alt="Preview" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-surface hover:bg-surface/80 text-fg rounded-lg transition-all"
              >
                Change Image
              </button>
              <button
                onClick={handleContinue}
                className="px-6 py-2 bg-primary hover:bg-accent text-white rounded-lg transition-all font-semibold"
              >
                Continue
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Upload className="w-8 h-8 text-primary" />
            </div>
            <div>
              <p className="text-lg text-fg mb-2">
                Drag and drop your image here
              </p>
              <p className="text-sm text-fg/50">or</p>
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-3 bg-primary hover:bg-accent text-white rounded-lg transition-all font-semibold inline-flex items-center gap-2"
            >
              <ImageIcon className="w-5 h-5" />
              Browse Files
            </button>
            <p className="text-xs text-fg/50 mt-4">
              Supported formats: JPG, PNG, GIF (Max 10MB)
            </p>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}
