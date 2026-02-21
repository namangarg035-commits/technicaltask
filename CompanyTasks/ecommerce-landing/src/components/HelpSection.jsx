import "../styles/helpSection.css";
import helpImage from "../assets/help-image.png";

export default function HelpSection() {
  return (
    <section className="helpSection">
      <div className="helpContainer">

        {/* LEFT CONTENT */}
        <div className="helpLeft">
          <p className="smallText">Grow your ecommerce store</p>

          <h2>
            <span>How We Can Help</span>
          </h2>

          <p className="description">
            Are you a busy digital Marketing agency lacking the time or staffing 
            to invest in designing and developing websites for your clients?
          </p>

          <p className="description">
            Perhaps you have a basic knowledge of Web Design and development 
            but have a client that wants their website to have functionality 
            beyond your toolset.
          </p>

          <button className="connectBtn">
            LET'S CONNECT →
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="helpRight">
          <img src={helpImage} alt="Ecommerce Demo" />
        </div>

      </div>
    </section>
  );
}