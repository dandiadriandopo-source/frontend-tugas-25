import "./Navbar.css";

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
          <li>Beranda</li>
          <li>Mulai Sedekah</li>
          <li>Hubungi kami</li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
