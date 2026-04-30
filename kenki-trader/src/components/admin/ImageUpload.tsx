"use client";

import { useState, useRef, useCallback, useId } from "react";
import Image from "next/image";
import {
  Upload,
  X,
  Star,
  StarOff,
  Loader2,
  Link2,
  ImageIcon,
  CheckCircle2,
  AlertCircle,
  GripVertical,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadedImage {
  url: string;
  uploading?: boolean;
  error?: string;
}

interface ImageUploadProps {
  urls: string[];
  primaryUrl: string;
  onUrlsChange: (urls: string[]) => void;
  onPrimaryChange: (url: string) => void;
}

export function ImageUpload({ urls, primaryUrl, onUrlsChange, onPrimaryChange }: ImageUploadProps) {
  const [draggingOver, setDraggingOver] = useState(false);
  const [uploading, setUploading] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [urlInput, setUrlInput] = useState("");
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [dragReorderIdx, setDragReorderIdx] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const urlInputId = useId();

  const uploadFile = useCallback(async (file: File): Promise<string | null> => {
    const form = new FormData();
    form.append("file", file);
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Upload failed");
      return json.url as string;
    } catch (err) {
      return null;
    }
  }, []);

  const handleFiles = useCallback(async (files: FileList | File[]) => {
    const arr = Array.from(files);
    if (!arr.length) return;

    // Add placeholders
    const tempIds = arr.map((f) => `uploading-${f.name}-${Date.now()}`);
    setUploading((prev) => Object.fromEntries([...Object.entries(prev), ...tempIds.map((id) => [id, true])]));

    const results = await Promise.all(
      arr.map(async (file, i) => {
        const url = await uploadFile(file);
        return { id: tempIds[i], url };
      })
    );

    setUploading((prev) => {
      const next = { ...prev };
      tempIds.forEach((id) => delete next[id]);
      return next;
    });

    const newUrls: string[] = [];
    const newErrors: Record<string, string> = {};
    results.forEach(({ id, url }) => {
      if (url) {
        newUrls.push(url);
      } else {
        newErrors[id] = "Failed to upload";
      }
    });

    if (newErrors && Object.keys(newErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...newErrors }));
    }

    if (newUrls.length > 0) {
      const updated = [...urls, ...newUrls];
      onUrlsChange(updated);
      if (!primaryUrl) onPrimaryChange(updated[0]);
    }
  }, [urls, primaryUrl, onUrlsChange, onPrimaryChange, uploadFile]);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDraggingOver(false);
    if (e.dataTransfer.files?.length) {
      handleFiles(e.dataTransfer.files);
    }
  }

  function handleRemove(url: string) {
    const updated = urls.filter((u) => u !== url);
    onUrlsChange(updated);
    if (primaryUrl === url) {
      onPrimaryChange(updated[0] ?? "");
    }
  }

  function handleSetPrimary(url: string) {
    onPrimaryChange(url);
    // Move to front
    const reordered = [url, ...urls.filter((u) => u !== url)];
    onUrlsChange(reordered);
  }

  function handleAddUrl() {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    if (urls.includes(trimmed)) { setUrlInput(""); return; }
    const updated = [...urls, trimmed];
    onUrlsChange(updated);
    if (!primaryUrl) onPrimaryChange(trimmed);
    setUrlInput("");
    setShowUrlInput(false);
  }

  // Simple drag-to-reorder
  function handleDragStart(e: React.DragEvent, idx: number) {
    setDragReorderIdx(idx);
    e.dataTransfer.effectAllowed = "move";
  }

  function handleDropOnCard(e: React.DragEvent, toIdx: number) {
    e.preventDefault();
    if (dragReorderIdx === null || dragReorderIdx === toIdx) return;
    const reordered = [...urls];
    const [moved] = reordered.splice(dragReorderIdx, 1);
    reordered.splice(toIdx, 0, moved);
    onUrlsChange(reordered);
    // Keep primary in sync
    if (urls[dragReorderIdx] === primaryUrl) {
      onPrimaryChange(reordered[toIdx]);
    }
    setDragReorderIdx(null);
  }

  const uploadingCount = Object.keys(uploading).length;

  return (
    <div className="space-y-5">
      {/* Drop zone */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload images — click or drag files here"
        onDragOver={(e) => { e.preventDefault(); setDraggingOver(true); }}
        onDragLeave={() => setDraggingOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click(); }}
        className={cn(
          "group relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200 select-none",
          draggingOver
            ? "border-amber-500 bg-amber-50 scale-[1.01]"
            : "border-slate-200 hover:border-amber-400 hover:bg-slate-50"
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          multiple
          className="sr-only"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
        />
        <div className="flex flex-col items-center gap-3 pointer-events-none">
          {uploadingCount > 0 ? (
            <>
              <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
              <p className="text-sm font-bold text-navy-950">Uploading {uploadingCount} file{uploadingCount > 1 ? "s" : ""}…</p>
            </>
          ) : (
            <>
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center transition-all",
                draggingOver ? "bg-amber-500 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-amber-100 group-hover:text-amber-600"
              )}>
                <Upload className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-navy-950">
                  {draggingOver ? "Drop to upload" : "Drag & drop images here"}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  or click to browse — JPEG, PNG, WebP, GIF · max 8 MB each
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Add by URL */}
      <div>
        {!showUrlInput ? (
          <button
            type="button"
            onClick={() => setShowUrlInput(true)}
            className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-navy-950 transition-colors"
          >
            <Link2 className="w-3.5 h-3.5" /> Add image by URL
          </button>
        ) : (
          <div className="flex gap-2">
            <label htmlFor={urlInputId} className="sr-only">Image URL</label>
            <input
              id={urlInputId}
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleAddUrl(); } }}
              placeholder="https://example.com/photo.jpg"
              autoFocus
              className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button
              type="button"
              onClick={handleAddUrl}
              className="px-4 py-2 bg-navy-950 text-white text-xs font-bold rounded-xl hover:bg-amber-500 hover:text-navy-950 transition-all"
            >
              Add
            </button>
            <button
              type="button"
              onClick={() => { setShowUrlInput(false); setUrlInput(""); }}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-xl"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Image grid */}
      {urls.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
              {urls.length} image{urls.length !== 1 ? "s" : ""} — drag to reorder
            </p>
            {primaryUrl && (
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-600 flex items-center gap-1">
                <Star className="w-3 h-3 fill-current" /> Primary selected
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {urls.map((url, idx) => {
              const isPrimary = url === primaryUrl;
              return (
                <div
                  key={url}
                  draggable
                  onDragStart={(e) => handleDragStart(e, idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => handleDropOnCard(e, idx)}
                  className={cn(
                    "group relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-grab active:cursor-grabbing",
                    isPrimary
                      ? "border-amber-500 shadow-lg shadow-amber-500/20"
                      : "border-slate-200 hover:border-slate-300"
                  )}
                >
                  <Image
                    src={url}
                    alt={`Product image ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, 33vw"
                    unoptimized
                  />

                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center gap-2">
                    {/* Set primary */}
                    <button
                      type="button"
                      onClick={() => handleSetPrimary(url)}
                      aria-label={isPrimary ? "Primary image" : "Set as primary image"}
                      className={cn(
                        "p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all",
                        isPrimary
                          ? "bg-amber-500 text-white"
                          : "bg-white/90 text-slate-700 hover:bg-amber-500 hover:text-white"
                      )}
                    >
                      {isPrimary ? <Star className="w-3.5 h-3.5 fill-current" /> : <StarOff className="w-3.5 h-3.5" />}
                    </button>

                    {/* Remove */}
                    <button
                      type="button"
                      onClick={() => handleRemove(url)}
                      aria-label="Remove image"
                      className="p-2 rounded-lg bg-white/90 text-red-500 hover:bg-red-500 hover:text-white opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Primary badge */}
                  {isPrimary && (
                    <div className="absolute top-1.5 left-1.5 px-2 py-0.5 bg-amber-500 text-white text-[9px] font-black uppercase tracking-wider rounded-md">
                      Primary
                    </div>
                  )}

                  {/* Index badge */}
                  <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 bg-black/50 text-white text-[9px] font-bold rounded">
                    {idx + 1}
                  </div>

                  {/* Drag handle hint */}
                  <div className="absolute top-1.5 right-1.5 text-white/0 group-hover:text-white/70 transition-all">
                    <GripVertical className="w-4 h-4" />
                  </div>
                </div>
              );
            })}

            {/* Uploading placeholders */}
            {Array.from({ length: uploadingCount }).map((_, i) => (
              <div
                key={`uploading-${i}`}
                className="aspect-[4/3] rounded-xl border-2 border-dashed border-amber-300 bg-amber-50 flex items-center justify-center"
              >
                <Loader2 className="w-6 h-6 text-amber-500 animate-spin" />
              </div>
            ))}
          </div>

          {/* Upload errors */}
          {Object.values(errors).length > 0 && (
            <div className="space-y-1">
              {Object.entries(errors).map(([id, msg]) => (
                <p key={id} className="flex items-center gap-1.5 text-xs text-red-600">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  {msg}
                  <button
                    type="button"
                    onClick={() => setErrors((e) => { const next = { ...e }; delete next[id]; return next; })}
                    className="ml-auto text-red-400 hover:text-red-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Empty state */}
      {urls.length === 0 && uploadingCount === 0 && (
        <div className="text-center py-4">
          <ImageIcon className="w-8 h-8 text-slate-200 mx-auto mb-2" />
          <p className="text-xs text-slate-400">No images yet. Upload or paste URLs above.</p>
        </div>
      )}

      {/* Summary line */}
      {urls.length > 0 && primaryUrl && (
        <div className="flex items-center gap-2 text-xs text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-2">
          <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="font-semibold">{urls.length} image{urls.length !== 1 ? "s" : ""} ready.</span>
          <span className="text-green-600 truncate">Primary: {primaryUrl.split("/").pop()}</span>
        </div>
      )}
    </div>
  );
}
