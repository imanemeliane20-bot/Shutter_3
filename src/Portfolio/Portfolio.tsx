
import { useState, useEffect } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface PortfolioImage {
  id: number;
  src: string;
  alt: string;
}

const portfolioImages: PortfolioImage[] = [
  {
    id: 1,
    src: "/images/photographer-at-work.webp",
    alt: "photographer-at-work",
  
  },
  {
    id: 2,
    src: "/images/gallery-6.webp",
    alt: "gallery6",
   
  },
  {
    id: 3,
    src: "/images/gallery-2.webp",
    alt: "gallery-2",
  },
  {
    id: 4,
    src: "/images/event-services.webp",
    alt: "event services",
  
  },
  {
    id: 5,
    src: "/images/client-2.webp",
    alt: "client 2",
  },
  {
    id: 6,
    src: "/images/gallery-4.webp",
    alt: "gallery4",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1772581405425-405555d91f58?auto=format&fit=crop&w=2000&q=90",
    alt: "Band performing under green concert lighting",
  },
  {
    id: 8,
    src: "/images/camera-holding-blog7.webp",
    alt: "Band performing live music on stage",
  },
  {
    id: 9,
     src: "/images/client-1.webp",
    alt: "camera holding",
   
  },
];

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const currentImage =
    selectedImage !== null ? portfolioImages[selectedImage] : null;

  const closeModal = () => setSelectedImage(null);

  const showPrevious = () => {
    setSelectedImage((current) =>
      current === null
        ? null
        : (current - 1 + portfolioImages.length) % portfolioImages.length
    );
  };

  const showNext = () => {
    setSelectedImage((current) =>
      current === null
        ? null
        : (current + 1) % portfolioImages.length
    );
  };

  useEffect(() => {
    if (selectedImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <section
      id="portfolio"
      className="relative min-h-screen overflow-hidden bg-[#080612] px-2 py-25"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#4C154C_0%,#200D24_45%,#080612_100%)] opacity-50" />

      <div className="relative z-10">
        {/* Masonry Gallery */}
        <div className="columns-1 gap-1 xl:columns-3">
          {portfolioImages.map((image, index) => (
            <div
              key={image.id}
              className="min-h-[2vw] border-primary border-2 relative mb-1 break-inside-avoid overflow-hidden bg-[#200D24]"
            >
              {/* Image */}
              <button
                type="button"
                onClick={() => setSelectedImage(index)}
                aria-label={`View ${image.alt}`}
                className="block w-full cursor-zoom-in"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading={image.id <= 5 ? "eager" : "lazy"}
                  className="block h-full w-full"
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      {currentImage && selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8"
          onClick={closeModal}
        >
          {/* Close */}
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close image viewer"
            className="absolute right-5 top-5 z-50 text-white transition-colors hover:text-accent"
          >
            <X size={30} />
          </button>

          {/* Previous */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous image"
            className="absolute left-3 z-50 text-white transition-colors hover:text-accent md:left-6"
          >
            <ChevronLeft size={36} />
          </button>

          {/* Main image */}
          <div
            className="flex h-full w-full max-w-6xl flex-col items-center justify-center gap-5"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="max-h-[85vh] max-w-full object-contain"
            />
            {/* Image counter */}
            <p className="text-xs font-Titan text-white/50">
              {selectedImage + 1} / {portfolioImages.length}
            </p>
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-3 z-50 text-white transition-colors hover:text-accent md:right-6"
          >
            <ChevronRight size={36} />
          </button>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
