import { useEffect, useState } from "react";

const navigationLinks = [
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Breakfast", href: "#breakfast" },
  { label: "Explore", href: "#explore" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.body.style.overflow = menuOpen ? "hidden" : "";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  const headerClassName = [
    "site-header",
    scrolled ? "site-header-scrolled" : "",
    menuOpen ? "site-header-menu-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={headerClassName}>
      <a
        className="brand"
        href="#home"
        aria-label="Juniper House Inn home"
        onClick={closeMenu}
      >
        <span className="brand-name">Juniper House Inn</span>
        <span className="brand-location">Northern Nevada</span>
      </a>

      <nav className="main-nav" aria-label="Main navigation">
        {navigationLinks.map((link) => (
          <a href={link.href} key={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className="header-button" href="#reserve">
        Check Availability
      </a>

      <button
        className={
          menuOpen
            ? "mobile-menu-button mobile-menu-button-open"
            : "mobile-menu-button"
        }
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((currentValue) => !currentValue)}
      >
        <span />
        <span />
        <span />
      </button>

      <div
        className={
          menuOpen
            ? "mobile-navigation-overlay mobile-navigation-overlay-open"
            : "mobile-navigation-overlay"
        }
        aria-hidden={!menuOpen}
      >
        <nav
          className="mobile-navigation"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          <p className="mobile-navigation-eyebrow">
            Explore Juniper House
          </p>

          {navigationLinks.map((link) => (
            <a href={link.href} key={link.href} onClick={closeMenu}>
              {link.label}
              <span aria-hidden="true">→</span>
            </a>
          ))}

          <a
            className="mobile-reservation-link"
            href="#reserve"
            onClick={closeMenu}
          >
            Plan Your Stay
          </a>
        </nav>

        <div className="mobile-navigation-details">
          <span>Northern Nevada</span>
          <span>Lake Access</span>
          <span>Breakfast Daily</span>
        </div>
      </div>
    </header>
  );
}

export default Header;