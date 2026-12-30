"use client";

import { useState } from "react";

import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";

interface GalleryItem {
  src: string;
  alt: string;
}

interface ProductGalleryProps {
  images: GalleryItem[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);
  const active = images[selected] ?? images[0];

  return (
    <div className="product-gallery">
      <div className="product-gallery-main chamfer-tl-md">
        <Img src={active.src} alt={active.alt} sizes={SIZES.half} />
      </div>

      {images.length > 1 && (
        <div className="product-gallery-thumbs" role="group" aria-label="Product views">
          {images.map((item, index) => (
            <button
              key={`${item.src}-${index}`}
              type="button"
              className={`product-gallery-thumb${selected === index ? " is-active" : ""}`}
              aria-label={`View image ${index + 1}: ${item.alt}`}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <Img src={item.src} alt={item.alt} sizes="140px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
