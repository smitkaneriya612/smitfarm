import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <h2>SmitFarm</h2>
      </div>

      <ul className="nav-links">

        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/farm">Our Farm</NavLink>
        </li>

        <li>
          <NavLink to="/cotton">Cotton Varieties</NavLink>
        </li>

        <li>
          <NavLink to="/process">Farming Process</NavLink>
        </li>

        <li>
          <NavLink to="/gallery">Gallery</NavLink>
        </li>

        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;