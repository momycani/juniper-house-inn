const amenities = [
  {
    title: "Breakfast Each Morning",
    category: "Morning Ritual",
    description:
      "Locally roasted coffee, assorted teas, juice, seasonal fruit, yogurt, granola, and fresh pastries are served each morning.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85",
    alt: "Fresh coffee and breakfast served at Juniper House Inn",
  },
  {
     title: "Garden Hot Tub",
  category: "Winter Favorite",
  description:
    "Settle into the warmth of our outdoor hot tub tucked into the garden, with fresh mountain air and peaceful seasonal views.",
  image:
    "https://images.unsplash.com/photo-1772040942277-b194d9d0b648?auto=format&fit=crop&w=1400&q=85",
  alt: "Outdoor hot tub set within a landscaped garden",
  },
  {
  title: "Lake Access",
  category: "Just Beyond the Inn",
  description:
    "Follow the short path from the inn to peaceful shoreline access for morning coffee, lakeside picnics, and quiet afternoons by the water.",
  image:
    "https://images.unsplash.com/photo-1691677432244-7a477b6ae48e?auto=format&fit=crop&w=1400&q=85",
  alt: "Short wooded path leading directly to a bright blue mountain lake",
},
  {
     title: "Wraparound Porch",
  category: "Four-Season Comfort",
  description:
    "Pull up a chair with morning coffee, a favorite book, or a warm blanket while enjoying a peaceful view of snowy mountains in the distance.",
   image:
    "https://images.unsplash.com/photo-1669695507840-348e90efd5e4?auto=format&fit=crop&w=1400&q=85",
  alt: "Covered wraparound porch with seating and distant snowy mountain views",
  },
  {
  title: "Garden Patio and Firepit",
  category: "Garden Evenings",
  description:
    "Gather around the firepit on our garden patio, settle into comfortable seating, and enjoy peaceful evenings surrounded by greenery.",
  image:
    "https://images.pexels.com/photos/38140659/pexels-photo-38140659/free-photo-of-modern-outdoor-patio-with-stone-seating.jpeg?auto=compress&dpr=1&h=750&w=1260",
  alt: "Landscaped garden patio with seating arranged around a central firepit",
},
  {
  title: "Thoughtful Comforts",
  category: "Included With Your Stay",
  description:
    "Complimentary Wi-Fi, luxury linens, locally inspired bath products, plush robes, and personalized area recommendations.",
  image:
    "https://images.unsplash.com/photo-1568342086387-e56f7ce38195?auto=format&fit=crop&w=1400&q=85",
  alt:
    "Plush white guest robe prepared in a boutique inn bathroom",
},
];

function Amenities() {
  return (
    <section className="amenities-section" id="amenities">
      <div className="amenities-heading">
        <p className="section-eyebrow">Everything You Need</p>

        <h2>The comforts of home, with a much better view.</h2>

        <p>
          Juniper House is designed for unhurried days and restorative nights,
          with welcoming shared spaces and thoughtful amenities inspired by
          every Northern Nevada season.
        </p>
      </div>

      <div className="amenities-grid">
        {amenities.map((amenity, index) => (
          <article className="amenity-card" key={amenity.title}>
            <img
              className="amenity-image"
              src={amenity.image}
              alt={amenity.alt}
              loading="lazy"
            />

            <div className="amenity-card-overlay" />

            <span className="amenity-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="amenity-content">
              <p className="amenity-category">{amenity.category}</p>

              <h3>{amenity.title}</h3>

              <p className="amenity-description">{amenity.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="amenities-footer-note">
        <p>
          All registered guests enjoy access to the inn’s shared amenities
          throughout their stay.
        </p>

        <a href="#reserve">
          Plan Your Stay
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

export default Amenities;