
import { useState } from "react";
import { Link } from "react-router-dom";
import "../Component/NavBar.css";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="head">

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" className="link" onClick={closeMenu}>Home</Link>
        <Link to="/book" className="link" onClick={closeMenu}>Book</Link>
        <Link to="/trips" className="link" onClick={closeMenu}>Trips</Link>
        <Link to="/checkIn" className="link" onClick={closeMenu}>Check-in</Link>
        <Link to="/deals" className="link" onClick={closeMenu}>Deals & Offers</Link>
        <Link to="/booking" className="link" onClick={closeMenu}>Booking Now</Link>
        <Link to="/login" className="link" onClick={closeMenu}>Login</Link>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

    </nav>
  );
}

export default NavBar;
