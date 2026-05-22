"use client";

import { useRef, useState } from "react";

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  preview: string | null;
}

export default function ImageUploader({ onImageSelect, preview }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      onImageSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="w-full bg-white border-2 border-gray-200 rounded-xl p-4 shadow-sm">
      <h2 className="text-xs font-black text-gray-400 mb-3 uppercase tracking-widest">
        📷 문제 사진 업로드
      </h2>

      {preview ? (
        <div className="relative rounded-lg overflow-hidden border-2 border-violet-200">
          <img src={preview} alt="업로드된 문제" className="w-full max-h-80 object-contain bg-gray-50" />
          <button
            onClick={() => inputRef.current?.click()}
            className="absolute bottom-3 right-3 bg-violet-600 text-white text-xs font-black px-3 py-1.5 rounded-lg border-2 border-violet-700 shadow-[2px_2px_0px_rgba(109,40,217,0.3)] hover:bg-violet-700 transition"
          >
            사진 변경
          </button>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`cursor-pointer border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center gap-3 transition-all duration-150 ${
            isDragging ? "border-violet-500 bg-violet-50" : "border-gray-300 bg-gray-50 hover:border-violet-400 hover:bg-violet-50"
          }`}
        >
          <div className="text-4xl">🔮</div>
          <div className="text-center">
            <p className="text-sm font-black text-gray-500">클릭하거나 사진을 드래그하세요</p>
            <p className="text-xs text-gray-400 mt-1 font-semibold">JPG, PNG, WEBP 지원</p>
          </div>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
    </div>
  );
}
