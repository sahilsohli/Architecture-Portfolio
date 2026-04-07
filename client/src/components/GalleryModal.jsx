import { useState } from "react";

const GalleryModal = ({ images, onClose }) => {
  const [index, setIndex] = useState(0);

  const next = () =>
    setIndex((index + 1) % images.length);

  const prev = () =>
    setIndex((index - 1 + images.length) % images.length);

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">

      {/* CLOSE */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white text-3xl"
      >
        ×
      </button>

      {/* PREV */}
      <button
        onClick={prev}
        className="absolute left-6 text-white text-4xl"
      >
        ‹
      </button>

      {/* IMAGE */}
      <img
        src={images[index]}
        className="max-h-[80vh] rounded-xl shadow-2xl"
      />

      {/* NEXT */}
      <button
        onClick={next}
        className="absolute right-6 text-white text-4xl"
      >
        ›
      </button>

    </div>
  );
};

export default GalleryModal;
