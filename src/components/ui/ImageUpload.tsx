"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Loader2, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { uploadImage } from "@/services/images.service";

interface ImageUploadProps {
  label?: string;
  value?: string;
  onChange: (url: string | null) => void;
  className?: string;
}

export function ImageUpload({ label, value, onChange, className }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setLoading(true);
    const result = await uploadImage(file);
    setLoading(false);

    if (result.status === "error") {
      setError(result.message);
      return;
    }
    onChange(result.url);
  };

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && <span className="text-xs font-semibold uppercase tracking-wide text-gray">{label}</span>}

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {value ? (
        <div className="relative aspect-video w-full max-w-xs overflow-hidden rounded-sm border border-border bg-surface">
          <Image src={value} alt="" fill className="object-cover" unoptimized />
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label="Quitar imagen"
            className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={loading}
          className="flex aspect-video w-full max-w-xs flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-border bg-surface text-gray-dim transition-colors hover:border-red/40 hover:text-gray disabled:opacity-60"
        >
          {loading ? <Loader2 className="size-5 animate-spin" /> : <Upload className="size-5" />}
          <span className="text-xs">{loading ? "Subiendo…" : "Subir imagen"}</span>
        </button>
      )}

      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}
