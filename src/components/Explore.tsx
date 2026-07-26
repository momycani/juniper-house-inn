import { useState } from "react";
import { attractions } from "../data/attractions";

type ExploreFilter = "all" | "warm" | "winter";

type ExploreProps = {
  onAddActivity: (activityTitle: string) => void;
};

const filterOptions: {
  label: string;
  value: ExploreFilter;
}[] = [
  {
    label: "All Experiences",
    value: "all",
  },
  {
    label: "Warm Weather",
    value: "warm",
  },
  {
    label: "Winter",
    value: "winter",
  },
];

const seasonLabels = {
  warm: "Warm Weather",
  winter: "Winter",
  "year-round": "Year-Round",
};

function Explore({ onAddActivity }: ExploreProps) {
  const [activeFilter, setActiveFilter] =
    useState<ExploreFilter>("all");

  const filteredAttractions = attractions.filter((attraction) => {
    if (activeFilter === "all") {
      return true;
    }

    return (
      attraction.season === activeFilter ||
      attraction.season === "year-round"
    );
  });

  function handleAddActivity(activityTitle: string) {
    onAddActivity(activityTitle);

    window.requestAnimationFrame(() => {
      document
        .getElementById("reserve")
        ?.scrollIntoView({ behavior: "smooth" });
    });
  }

  return (
    <section className="explore-section" id="explore">
      <div className="explore-heading">
        <div>
          <p className="section-eyebrow">Beyond the Inn</p>

          <h2>Every season brings another reason to stay.</h2>
        </div>

        <p>
          Juniper House places you close to water, trails, winter recreation,
          local dining, and small-town discoveries. Spend the day adventuring
          or make absolutely no plans at all.
        </p>
      </div>

      <div
        className="explore-filters"
        aria-label="Filter activities by season"
      >
        {filterOptions.map((option) => (
          <button
            className={
              activeFilter === option.value
                ? "explore-filter-button explore-filter-button-active"
                : "explore-filter-button"
            }
            type="button"
            key={option.value}
            onClick={() => setActiveFilter(option.value)}
            aria-pressed={activeFilter === option.value}
          >
            {option.label}
          </button>
        ))}
      </div>

      <p className="explore-result-count" aria-live="polite">
        Showing {filteredAttractions.length}{" "}
        {filteredAttractions.length === 1
          ? "experience"
          : "experiences"}
      </p>

      <div className="attractions-grid">
        {filteredAttractions.map((attraction) => (
          <article className="attraction-card" key={attraction.id}>
            <div className="attraction-image-wrapper">
              <img
                className="attraction-image"
                src={attraction.image}
                alt={attraction.title}
                loading="lazy"
              />

              <span className="attraction-season">
                {seasonLabels[attraction.season]}
              </span>

              <span className="attraction-distance">
                {attraction.distance}
              </span>
            </div>

            <div className="attraction-content">
              <p className="attraction-category">
                {attraction.category}
              </p>

              <h3>{attraction.title}</h3>

              <p className="attraction-description">
                {attraction.description}
              </p>

              <button
                className="attraction-link"
                type="button"
                onClick={() => handleAddActivity(attraction.title)}
              >
                Add to Your Stay
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="explore-note">
        <p>
          Looking for something specific? We are happy to recommend seasonal
          activities, scenic drives, restaurants, and quieter local favorites.
        </p>

        <a href="#contact">Ask the Innkeeper</a>
      </div>
    </section>
  );
}

export default Explore;