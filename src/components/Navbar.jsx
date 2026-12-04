import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand" aria-label="Weather Around Us home">
          <span className="brand-mark" aria-hidden="true">☀</span>
          <span>Weather Around Us</span>
        </NavLink>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}
