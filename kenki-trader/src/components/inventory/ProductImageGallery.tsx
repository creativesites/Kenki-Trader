"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { Expand, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductImageGalleryProps {
  images: string[];
  productName: string;
}

const PLACEHOLDER = "/images/machinery-placeholder.jpg";

export function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
  const allImages = images.length > 0 ? images : [PLACEHOLDER];
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((i) => (i === 0 ? allImages.length - 1 : i - 1));
  }, [allImages.length]);

  const goNext = useCallback(() => {
    setActiveIndex((i) => (i === allImages.length - 1 ? 0 : i + 1));
  }, [allImages.length]);

  // Keyboard navigation for the main image (left/right arrows)
  useEffect(() => {
    if (lightboxOpen) return; // defer to lightbox when it's open
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, goPrev, goNext]);

  const slides = allImages.map((src) => ({ src, alt: productName }));

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-gray-100 group">
        <Image
          src={allImages[activeIndex] ?? PLACEHOLDER}
          alt={`${productName} — image ${activeIndex + 1} of ${allImages.length}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover transition-opacity duration-200"
        />

        {/* Prev / Next arrows — only shown when multiple images */}
        {allImages.length > 1 && (
          <>
            <button
              onClick={goPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              onClick={goNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}

        {/* Expand to fullscreen button */}
        <button
          onClick={() => openLightbox(activeIndex)}
          className="absolute top-3 right-3 p-2 rounded-md bg-black/50 text-white hover:bg-black/70 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
          aria-label="View full-screen image"
        >
          <Expand className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Image counter badge */}
        {allImages.length > 1 && (
          <div className="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-black/50 text-white text-xs font-medium">
            {activeIndex + 1} / {allImages.length}
          </div>
        )}
      </div>

      {/* Thumbnail strip */}
      {allImages.length > 1 && (
        <div
          className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide"
          aria-label="Product image thumbnails"
          role="group"
        >
          {allImages.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "relative flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500",
                i === activeIndex
                  ? "border-amber-500 shadow-amber-glow"
                  : "border-transparent hover:border-gray-300 opacity-70 hover:opacity-100"
              )}
              aria-label={`View image ${i + 1}${i === activeIndex ? " (current)" : ""}`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={slides}
        index={lightboxIndex}
        plugins={[Thumbnails, Zoom]}
        thumbnails={{ position: "bottom" }}
        styles={{
          container: { backgroundColor: "rgba(0,0,0,0.9)" },
        }}
      />
    </div>
  );
}
