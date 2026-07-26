import { useEffect, useState } from "react";

const galleryImages = [
  {
  src:
    "https://images.pexels.com/photos/2294125/pexels-photo-2294125.jpeg?cs=srgb&dl=pexels-gochrisgoxyz-2294125.jpg&fm=jpg",
  alt:
    "Large two-story log cabin style inn with balconies and a wraparound porch",
  label: "The Inn",
},
  {
  src:
    "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1400&q=85",
  alt:
    "Warm rustic guest room with a king bed and natural wood details",
  label: "Guest Rooms",
},
  {
    src: "https://images.unsplash.com/photo-1669695507840-348e90efd5e4?auto=format&fit=crop&w=1400&q=85",
    alt: "Wraparound porch with seating and distant mountain views",
    label: "The Porch",
  },
  {
    src: "https://images.unsplash.com/photo-1772040942277-b194d9d0b648?auto=format&fit=crop&w=1400&q=85",
    alt: "Garden hot tub surrounded by landscaping and greenery",
    label: "Garden Hot Tub",
  },
 {
  src:
    "https://images.unsplash.com/photo-1433155805822-ffc337821a5b?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=85&w=1800",
  alt:
    "Rustic continental breakfast buffet with pastries, bread, juice, fruit, cereal, and morning refreshments",
  label: "Breakfast",
},
  {
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=85",
    alt: "Mountain lake landscape in Northern Nevada",
    label: "Northern Nevada",
  },
];

function Gallery() {
  const [selectedImage, setSelectedImage] = useState<
    (typeof galleryImages)[number] | null
  >(null);

  useEffect(() => {
    if (!selectedImage) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  return (
    <>
      <section className="gallery-section" id="gallery">
        <div className="gallery-heading">
          <p className="section-eyebrow">A Glimpse of Juniper House</p>
          <h2>Picture yourself here.</h2>
          <p>
            Quiet rooms, slow mornings, peaceful outdoor spaces, and the
            natural beauty of Northern Nevada.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <button
              className={`gallery-item gallery-item-${index + 1}`}
              type="button"
              key={image.src}
              onClick={() => setSelectedImage(image)}
              aria-label={`Open larger view of ${image.label}`}
            >
              <img src={image.src} alt={image.alt} />

              <span className="gallery-overlay">
                <span>{image.label}</span>
                <strong>View Photo</strong>
              </span>
            </button>
          ))}
        </div>
      </section>

      {selectedImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedImage.label} photo`}
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="lightbox-close"
            type="button"
            aria-label="Close photo"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={selectedImage.src} alt={selectedImage.alt} />

            <div className="lightbox-caption">
              <p>{selectedImage.label}</p>
              <span>Juniper House Inn</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Gallery;