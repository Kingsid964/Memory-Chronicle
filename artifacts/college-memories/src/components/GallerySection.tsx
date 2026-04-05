import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

import gallery1 from "../assets/images/gallery-1.png";
import gallery2 from "../assets/images/gallery-2.png";
import gallery3 from "../assets/images/gallery-3.png";
import gallery4 from "../assets/images/gallery-4.png";
import gallery5 from "../assets/images/gallery-5.png";
import gallery6 from "../assets/images/gallery-6.png";
import gallery7 from "../assets/images/gallery-7.png";
import gallery8 from "../assets/images/gallery-8.png";
import gallery9 from "../assets/images/gallery-9.png";

const photos = [
  { id: 1, src: gallery1, caption: "Late nights in the library", span: "col-span-1 row-span-2" },
  { id: 2, src: gallery2, caption: "First day jitters", span: "col-span-1 row-span-1" },
  { id: 3, src: gallery3, caption: "That one concert", span: "col-span-1 row-span-1" },
  { id: 4, src: gallery4, caption: "Dorm room hangs", span: "col-span-2 row-span-1" },
  { id: 5, src: gallery5, caption: "Graduation caps", span: "col-span-1 row-span-2" },
  { id: 6, src: gallery6, caption: "Late night food run", span: "col-span-1 row-span-1" },
  { id: 7, src: gallery7, caption: "Campus walks", span: "col-span-1 row-span-1" },
  { id: 8, src: gallery8, caption: "Farewell hugs", span: "col-span-2 row-span-1" },
  { id: 9, src: gallery9, caption: "Road trip", span: "col-span-1 row-span-1" },
];

export function GallerySection() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setSelectedId(null);
  };

  const selectedPhoto = photos.find((p) => p.id === selectedId);

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto" id="gallery">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Captured Moments</h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`relative group overflow-hidden rounded-2xl cursor-pointer ${
              photo.span.includes("col-span-2") ? "md:col-span-2" : ""
            } ${photo.span.includes("row-span-2") ? "md:row-span-2" : ""}`}
            onClick={() => setSelectedId(photo.id)}
          >
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay z-10"></div>
            <img
              src={photo.src}
              alt={photo.caption}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 z-20">
              <p className="text-white font-medium text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                {photo.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-12 backdrop-blur-sm"
            onClick={() => setSelectedId(null)}
            onKeyDown={handleKeyDown}
            tabIndex={0}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedId(null);
              }}
            >
              <X size={32} />
            </button>
            <motion.div
              layoutId={`photo-${selectedPhoto.id}`}
              className="relative max-w-5xl w-full max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.caption}
                className="w-full h-[80vh] object-contain rounded-lg shadow-2xl shadow-primary/20"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-center">
                <p className="text-white text-xl font-serif">{selectedPhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
