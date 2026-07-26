import { useState } from "react";
import { rooms } from "../data/rooms";
import type { Room } from "../types/room";
import RoomDetailsModal from "./RoomDetailsModal";

type RoomsProps = {
  onRequestRoom: (roomName: string) => void;
};

function Rooms({ onRequestRoom }: RoomsProps) {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  return (
    <>
      <section className="rooms-section" id="rooms">
        <div className="section-heading">
          <div>
            <p className="section-eyebrow">Stay With Us</p>
            <h2>Rooms made for lingering.</h2>
          </div>

          <p className="section-introduction">
            Each guest room has its own character, with comfortable
            furnishings, thoughtful details, and views inspired by the
            Northern Nevada landscape.
          </p>
        </div>

        <div className="rooms-grid">
          {rooms.map((room) => (
            <article className="room-card" key={room.id}>
              <div className="room-image-wrapper">
                <img
                  className="room-image"
                  src={room.image}
                  alt={`${room.name} guest room`}
                />

                <p className="room-price">
                  From <strong>${room.price}</strong> / night
                </p>
              </div>

              <div className="room-content">
                <div className="room-meta">
                  <span>{room.bed}</span>
                  <span>Sleeps {room.sleeps}</span>
                </div>

                <h3>{room.name}</h3>

                <p className="room-description">{room.description}</p>

                <ul
                  className="room-features"
                  aria-label={`${room.name} features`}
                >
                  {room.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <button
                  className="room-link"
                  type="button"
                  onClick={() => setSelectedRoom(room)}
                >
                  View Room Details
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedRoom && (
        <RoomDetailsModal
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
          onRequestRoom={onRequestRoom}
        />
      )}
    </>
  );
}

export default Rooms;