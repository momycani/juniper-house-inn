import { useState } from "react";

const guestNotes = [
  {
    quote:
      "The porch became our favorite place each morning. Coffee, mountain air, and absolutely nowhere we needed to be.",
    guest: "Mara and David",
    stay: "Anniversary Weekend",
    room: "The Juniper Suite",
  },
  {
    quote:
      "We spent the day by the lake, came back for the hot tub, and finished the evening beside the firepit. It felt wonderfully private.",
    guest: "Claire and Jordan",
    stay: "Summer Getaway",
    room: "The Lakeview Room",
  },
  {
    quote:
      "The Sage Room was warm, quiet, and beautifully comfortable. Breakfast on the garden patio was the perfect start to each day.",
    guest: "Elena",
    stay: "Solo Retreat",
    room: "The Sage Room",
  },
  {
    quote:
      "After skiing, returning to fresh pastries, warm drinks, and the garden hot tub was exactly what we hoped a winter inn would feel like.",
    guest: "Nina and Paul",
    stay: "Winter Escape",
    room: "The Juniper Suite",
  },
];

function Guestbook() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeNote = guestNotes[activeIndex];

  function showPreviousNote() {
    setActiveIndex(
      (currentIndex) =>
        (currentIndex - 1 + guestNotes.length) % guestNotes.length,
    );
  }

  function showNextNote() {
    setActiveIndex(
      (currentIndex) => (currentIndex + 1) % guestNotes.length,
    );
  }

  return (
    <section className="guestbook-section" aria-labelledby="guestbook-title">
      <div className="guestbook-layout">
        <div className="guestbook-image">
          <div className="guestbook-image-overlay" />

          <div className="guestbook-image-content">
            <p className="section-eyebrow">The Guestbook</p>

            <h2 id="guestbook-title">
              The best stays are the ones you keep thinking about.
            </h2>

            <p>
              A collection of sample guest impressions created for this
              fictional hospitality experience.
            </p>
          </div>
        </div>

        <div className="guestbook-content">
          <div className="guestbook-topline">
            <span>
              Note {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <span>
              {String(guestNotes.length).padStart(2, "0")} Total
            </span>
          </div>

          <div className="guestbook-quote-mark" aria-hidden="true">
            “
          </div>

          <blockquote>
            <p>{activeNote.quote}</p>

            <footer>
              <strong>{activeNote.guest}</strong>
              <span>
                {activeNote.stay} · {activeNote.room}
              </span>
            </footer>
          </blockquote>

          <div className="guestbook-controls">
            <div
              className="guestbook-dots"
              aria-label="Choose a guestbook entry"
            >
              {guestNotes.map((note, index) => (
                <button
                  className={
                    index === activeIndex
                      ? "guestbook-dot guestbook-dot-active"
                      : "guestbook-dot"
                  }
                  type="button"
                  key={`${note.guest}-${note.stay}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show guest note ${index + 1}`}
                  aria-pressed={index === activeIndex}
                />
              ))}
            </div>

            <div className="guestbook-arrows">
              <button
                type="button"
                onClick={showPreviousNote}
                aria-label="Previous guest note"
              >
                ←
              </button>

              <button
                type="button"
                onClick={showNextNote}
                aria-label="Next guest note"
              >
                →
              </button>
            </div>
          </div>

          <p className="guestbook-disclaimer">
            Sample guest comments created for this portfolio demonstration.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Guestbook;