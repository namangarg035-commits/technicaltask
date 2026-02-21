import "../styles/navbar.css";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <header className="header">
      <div className="navContainer">
        {/* LEFT - LOGO */}
        <div className="logoContainer">
          <img src={logo} alt="KDS Logo" className="logoImg" />
          
        </div>

        {/* CENTER - MENU */}
        <ul className="links">
          <li>ABOUT US</li>
          <li>SERVICES</li>
          <li>OUR PORTFOLIO</li>
          <li>TESTIMONIALS</li>
          <li>CONTACT US</li>
        </ul>

        {/* RIGHT - BUTTON */}
        <button className="callBtn">
          CALL NOW : 9045301702
        </button>
      </div>

      {/* Bottom Gradient Line */}
      <div className="navBottomLine"></div>
    </header>
  );
}