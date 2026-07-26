const breakfastItems = [
  {
    title: "Fresh Pastries",
    description: "Croissants, muffins, scones, and seasonal baked specialties.",
  },
  {
    title: "Fruit and Granola",
    description: "Fresh fruit, yogurt, house granola, and simple morning favorites.",
  },
  {
    title: "Coffee and Tea",
    description: "Locally roasted coffee, assorted teas, juice, and sparkling water.",
  },
  {
    title: "Seasonal Touches",
    description: "Small-batch jams, local honey, and rotating Northern Nevada flavors.",
  },
];

function Breakfast() {
  return (
    <section className="breakfast-section" id="breakfast">
      <div className="breakfast-image-wrapper">
        <img
          className="breakfast-image"
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85"
          alt="Coffee and breakfast served at Juniper House Inn"
        />

        <div className="breakfast-time">
          <span>Served Daily</span>
          <strong>7:30 AM – 10:00 AM</strong>
        </div>
      </div>

      <div className="breakfast-content">
        <p className="section-eyebrow">Good Morning</p>

        <h2>Breakfast tastes better when there is nowhere to rush.</h2>

        <p className="breakfast-introduction">
          Begin your morning with freshly brewed coffee, warm pastries, and
          thoughtfully selected breakfast favorites. Enjoy your meal in the
          dining room, beside the garden, or from a quiet chair on the porch.
        </p>

        <div className="breakfast-menu">
          {breakfastItems.map((item) => (
            <article className="breakfast-item" key={item.title}>
              <span className="breakfast-marker" aria-hidden="true" />

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="dietary-note">
          <span aria-hidden="true">✦</span>

          <p>
            Please share dietary needs when reserving. Gluten-free, dairy-free,
            and vegetarian options are available with advance notice.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Breakfast;