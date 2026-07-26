function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="eyebrow">A Northern Nevada Bed and Breakfast</p>

        <h1>Come for the quiet. Stay for the view.</h1>

        <p className="hero-description">
          Thoughtfully designed rooms, peaceful lake access, warm hospitality,
          and slow mornings in the mountains.
        </p>

        <div className="hero-actions">
          <a className="primary-button" href="#rooms">
            Explore Our Rooms
          </a>

          <a className="secondary-button" href="#reserve">
            Plan Your Stay
          </a>
        </div>
      </div>

      <div className="hero-details">
        <span>Lake Access</span>
        <span>Daily Breakfast</span>
        <span>Garden Hot Tub</span>
        <span>Mountain Views</span>
      </div>
    </section>
  );
}

export default Hero;