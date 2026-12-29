import { ImagePlus, Upload, X } from 'lucide-react';
import { type DragEvent, useRef, useState } from 'react';
import type { Dictionary } from '../lib/i18n';

interface AdminMediaFieldProps {
  mediaUrl: string;
  uploading: boolean;
  t: Dictionary;
  onChangeUrl: (url: string) => void;
  onUploadFile: (file: File) => void;
}

export function AdminMediaField({
  mediaUrl,
  uploading,
  t,
  onChangeUrl,
  onUploadFile,
}: AdminMediaFieldProps) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      onUploadFile(file);
    }
  };

  return (
    <div>
      <span className="font-mono-tech block text-[11px] font-bold tracking-wider text-[#9AA5B4] uppercase">
        {t.admin.fields.mediaUrl}
      </span>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`mt-1.5 flex flex-wrap items-center justify-between gap-2 border border-dashed p-3 transition-colors ${
          dragActive
            ? 'border-[#E6B84C] bg-[#E6B84C]/10'
            : 'border-[#E6B84C]/50 bg-[#11151B]'
        }`}
      >
        <div className="flex items-center gap-2 text-xs text-[#9AA5B4]">
          <ImagePlus className="h-4 w-4 text-[#E6B84C]" />
          <span>{uploading ? t.admin.uploading : t.admin.mediaHint}</span>
        </div>
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onUploadFile(f);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[#E6B84C] bg-[#181E27] px-3 py-1.5 text-xs font-bold text-[#EFECE4] hover:bg-[#E6B84C] hover:text-[#11151B] disabled:opacity-50"
          >
            <Upload className="h-3.5 w-3.5" />
            {t.admin.uploadMedia}
          </button>
          {mediaUrl && (
            <button
              type="button"
              onClick={() => onChangeUrl('')}
              className="inline-flex cursor-pointer items-center gap-1 border border-[#F06A6A]/70 px-2.5 py-1.5 text-xs font-bold text-[#F06A6A] hover:bg-[#B83232] hover:text-[#EFECE4]"
            >
              <X className="h-3.5 w-3.5" />
              {t.admin.removeMedia}
            </button>
          )}
        </div>
      </div>
      <input
        type="text"
        value={mediaUrl}
        onChange={(e) => onChangeUrl(e.target.value)}
        placeholder="/uploads/... or https://..."
        className="font-mono-tech mt-2 w-full border border-[#2B3544] bg-[#11151B] px-3 py-2 text-xs text-[#EFECE4] placeholder-[#9AA5B4]/50"
      />
    </div>
  );
}
