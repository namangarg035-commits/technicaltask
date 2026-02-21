import "../styles/contact.css";

export default function Contact() {
  return (
    <section className="contactSection">
      <div className="contactWrapper">

        {/* LEFT PANEL */}
        <div className="contactLeft">
          <h2>
            Ready to Build Next-Level Custom Digital Solutions?
          </h2>

          <p>
            Please fill in the form and let's chat understand how we can help you better
          </p>

          <div className="callCard">
            <span>Call Us</span>
            <h3>+1-585-566-2070</h3>
            <small>UNITED STATES</small>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="contactRight">
          <h3>Get Answers to your Questions</h3>

          <div className="row">
            <input placeholder="First name*" />
            <input placeholder="Last name*" />
          </div>

          <div className="row">
            <select>
              <option>🇺🇸</option>
            </select>
            <input placeholder="Phone number*" />
          </div>

          <input placeholder="Business email*" />

          <select>
            <option>Services*</option>
          </select>

          <textarea placeholder="Message*"></textarea>

          <button className="submitBtn">
            let's connect →
          </button>
        </div>

      </div>
    </section>
  );
}