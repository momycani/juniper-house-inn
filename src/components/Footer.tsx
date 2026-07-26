function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-column">
          <a className="footer-brand" href="#home">
            <span>Juniper House Inn</span>
            <small>Northern Nevada</small>
          </a>

          <p>
            A peaceful boutique bed-and-breakfast created for slow mornings,
            restorative stays, and memorable Northern Nevada escapes.
          </p>

          <a className="footer-availability-link" href="#reserve">
            Check Availability
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="footer-column">
          <h2>Discover</h2>

          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#rooms">Rooms</a>
            <a href="#amenities">Amenities</a>
            <a href="#breakfast">Breakfast</a>
            <a href="#explore">Explore</a>
            <a href="#gallery">Gallery</a>
          </nav>
        </div>

        <div className="footer-column">
          <h2>Your Stay</h2>

          <nav className="footer-nav" aria-label="Stay information">
            <a href="#reserve">Reservation Inquiry</a>
            <a href="#stay-details">Stay Details and Policies</a>
            <a href="#breakfast">Morning Breakfast</a>
            <a href="#amenities">Property Amenities</a>
            <a href="#contact">Contact the Inn</a>
          </nav>
        </div>

        <div className="footer-column footer-contact">
          <h2>Contact</h2>

          <address>
            <span>Northern Nevada</span>

            <a href="tel:+17755550147">
              (775) 555-0147
            </a>

            <a href="mailto:stay@juniperhouseinn.example">
              stay@juniperhouseinn.example
            </a>
          </address>

          <p>
            Guest inquiries are welcomed daily from 8:00 AM to 7:00 PM.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} Juniper House Inn
        </p>

        <p>
          Fictional hospitality property created as a portfolio demonstration.
        </p>

        <a href="#home">
          Back to Top
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}

export default Footer;