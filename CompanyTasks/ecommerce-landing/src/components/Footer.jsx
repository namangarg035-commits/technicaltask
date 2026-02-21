import "../styles/footer.css";
import logo from "../assets/logo.png";
import { FaInstagram, FaPinterestP, FaLinkedinIn, FaFacebookF, FaTwitter } from "react-icons/fa";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="footerSection">

      {/* TOP FOOTER */}
      <div className="footerTop">

        {/* COLUMN 1 */}
        <div className="footerCol">
          <img src={logo} alt="logo" className="footerLogo" />

          <p><strong>Home Address:</strong> First Floor, D242, F-32B, Sector 63 Rd, Noida, 201301 Uttar Pradesh</p>

          <p><strong>Phone:</strong> +1-585-566-2070</p>

          <p><strong>Email:</strong> info@kusheldigi.com</p>
        </div>

        {/* COLUMN 2 */}
        <div className="footerCol">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Service</li>
            <li>Portfolio</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* COLUMN 3 */}
        <div className="footerCol">
          <h4>Our Services</h4>
          <ul>
            <li>Digital Transformation</li>
            <li>Store Design & Development</li>
            <li>Platform Migration</li>
            <li>Custom Tech Stack Development</li>
            <li>Third Party Integration</li>
            <li>App Development</li>
          </ul>
        </div>

        {/* COLUMN 4 */}
        <div className="footerCol">
          <h4>Company</h4>
          <ul>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Refund Policy</li>
            <li>NDA Policy</li>
          </ul>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footerBottom">

        <div className="socialIcons">
          <FaInstagram />
          <FaPinterestP />
          <FaLinkedinIn />
          <FaFacebookF />
          <FaTwitter />
        </div>

        <button className="backToTop">
          Back to top <MdOutlineKeyboardArrowUp />
        </button>

        <p>@2023 Kusheldigi. All Rights Reserved.</p>

      </div>

    </footer>
  );
}