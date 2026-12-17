"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "../../src/context/LanguageContext";
import { translations } from "../../src/translations";

const GALLERY_IMAGE_IDS = [
  "slab1",
  "column1",
  "slab2",
  "column2",
  "column3",
  "wall1",
  "beam1",
  "beam2",
  "wall2",
  "delivery1",
  "delivery2",
  "delivery3",
  "delivery4",
  "slab3",
  "slab4",
  "slab5",
  "slab6",
  "yard1",
  "yard2",
  "yard3",
  "slab7",
  "slab8",
  "slab9",
  "slab10",
  "column4",
  "beam3",
  "slab11",
  "yard4",
  "cutting1",
  "slab12",
  "shop1",
  "shop2",
  "column5",
  "yard5",
  "yard6",
  "yard7",
  "cutting2",
  "column6",
  "column7",
  "slab13",
  "yard8",
  "beam4",
  "cutting3",
] as const;

export default function GalleryPage() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const materials = GALLERY_IMAGE_IDS.map((id) => ({
    image: `/gallery/${id}.jpg`,
    name: t.galleryCaptions[id],
  }));

  const selectedItem =
    selectedIndex !== null ? materials[selectedIndex] : null;

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + materials.length) % materials.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % materials.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + materials.length) % materials.length
        );
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % materials.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, materials.length]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full">
        <img
          src="/gallery/gallery.png"
          alt={t.galleryTitle}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            {t.galleryTitle}
          </h1>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          {materials.map((item, index) => (
            <div key={item.image} className="space-y-4">
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="block w-full overflow-hidden rounded-lg shadow-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/70"
                aria-label={`View ${item.name}`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-[250px] object-cover hover:scale-105 transition duration-300"
                />
              </button>

              <p className="text-white text-lg font-semibold">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Popup */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.name}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close image preview"
            className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 transition cursor-pointer"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 md:left-6 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 transition cursor-pointer"
          >
            <ChevronLeft size={28} />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center gap-4"
          >
            <img
              src={selectedItem.image}
              alt={selectedItem.name}
              className="max-h-[80vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
            />
            <p className="text-white text-lg font-semibold text-center px-4">
              {selectedItem.name}
            </p>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-3 md:right-6 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 transition cursor-pointer"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </>
  );
}
