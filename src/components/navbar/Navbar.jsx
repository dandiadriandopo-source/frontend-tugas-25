import "./Navbar.css";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <div className="navbar-child">
        <div className="head-wrapp">
          <img
            className="logo"
            src="../public/logoDonateDoIt/logo-Photoroom.png"
            alt="logo_DonateDoIt"
          />
          <p>DonateDoIt. Website Sedekah dan Donasi Terpercaya</p>
        </div>
        <ul>
          <li>
            <NavLink
              to={"/"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/dashboard"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/about"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Tentang Kami
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
