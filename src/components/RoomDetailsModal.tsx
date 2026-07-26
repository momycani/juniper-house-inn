import { useEffect, useState } from "react";
import type { Room } from "../types/room";

type RoomDetailsModalProps = {
  room: Room;
  onClose: () => void;
  onRequestRoom: (roomName: string) => void;
};

function RoomDetailsModal({
  room,
  onClose,
  onRequestRoom,
}: RoomDetailsModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const activeImage = room.gallery[activeImageIndex];

  useEffect(() => {
    setActiveImageIndex(0);
  }, [room.id]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowRight") {
        setActiveImageIndex(
          (currentIndex) => (currentIndex + 1) % room.gallery.length,
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveImageIndex(
          (currentIndex) =>
            (currentIndex - 1 + room.gallery.length) % room.gallery.length,
        );
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, room.gallery.length]);

  function showPreviousImage() {
    setActiveImageIndex(
      (currentIndex) =>
        (currentIndex - 1 + room.gallery.length) % room.gallery.length,
    );
  }

  function showNextImage() {
    setActiveImageIndex(
      (currentIndex) => (currentIndex + 1) % room.gallery.length,
    );
  }

  function showFeatureImage(feature: string) {
    const featureImageIndex = room.gallery.findIndex(
      (image) => image.label === feature,
    );

    if (featureImageIndex >= 0) {
      setActiveImageIndex(featureImageIndex);
    }
  }

  function handleRequestRoom() {
    onRequestRoom(room.name);
    onClose();

    window.requestAnimationFrame(() => {
      document
        .getElementById("reserve")
        ?.scrollIntoView({ behavior: "smooth" });
    });
  }

  return (
    <div
      className="room-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-modal-title"
      onClick={onClose}
    >
      <div
        className="room-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="room-modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close room details"
        >
          ×
        </button>

        <div className="room-modal-media">
          <div className="room-modal-image-wrapper">
            <img
              className="room-modal-image"
              src={activeImage.src}
              alt={activeImage.alt}
            />

            <button
              className="room-gallery-arrow room-gallery-arrow-left"
              type="button"
              onClick={showPreviousImage}
              aria-label="View previous room image"
            >
              ‹
            </button>

            <button
              className="room-gallery-arrow room-gallery-arrow-right"
              type="button"
              onClick={showNextImage}
              aria-label="View next room image"
            >
              ›
            </button>

            <div className="room-modal-image-caption">
              <span>{activeImage.label}</span>

              <small>
                {activeImageIndex + 1} of {room.gallery.length}
              </small>
            </div>

            <div className="room-modal-price">
              <span>Starting at</span>
              <strong>${room.price}</strong>
              <small>per night</small>
            </div>
          </div>

          <div
            className="room-modal-thumbnails"
            aria-label={`${room.name} photo gallery`}
          >
            {room.gallery.map((image, index) => (
              <button
                className={
                  index === activeImageIndex
                    ? "room-thumbnail room-thumbnail-active"
                    : "room-thumbnail"
                }
                type="button"
                key={image.label}
                onClick={() => setActiveImageIndex(index)}
                aria-label={`View ${image.label}`}
                aria-pressed={index === activeImageIndex}
              >
                <img src={image.src} alt="" />
                <span>{image.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="room-modal-content">
          <p className="section-eyebrow">Your Room</p>

          <h2 id="room-modal-title">{room.name}</h2>

          <div className="room-modal-meta">
            <span>{room.bed}</span>
            <span>Sleeps {room.sleeps}</span>
          </div>

          <p className="room-modal-description">{room.description}</p>

          <div
            className="room-modal-feature-buttons"
            aria-label="View room features"
          >
            {room.features.map((feature) => (
              <button
                type="button"
                key={feature}
                onClick={() => showFeatureImage(feature)}
                aria-pressed={activeImage.label === feature}
              >
                {feature}
              </button>
            ))}
          </div>

          <div className="room-modal-divider" />

          <h3>Included With Every Stay</h3>

          <ul className="room-modal-features">
            <li>
              <span aria-hidden="true">✓</span>
              Daily continental breakfast
            </li>

            <li>
              <span aria-hidden="true">✓</span>
              Complimentary Wi-Fi
            </li>

            <li>
              <span aria-hidden="true">✓</span>
              Luxury linens and bath products
            </li>

            <li>
              <span aria-hidden="true">✓</span>
              Lake and garden access
            </li>
          </ul>

          <div className="room-modal-note">
            <span aria-hidden="true">✦</span>

            <p>
              Every stay includes breakfast, lake access, use of the garden
              hot tub, and access to the porch and patio.
            </p>
          </div>

          <button
            className="room-request-button"
            type="button"
            onClick={handleRequestRoom}
          >
            Request This Room
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoomDetailsModal;