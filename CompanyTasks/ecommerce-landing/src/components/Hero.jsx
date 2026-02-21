import "../styles/Hero.css";
import heroBg from "../assets/hero-bg.jpg";

export default function Hero() {
  return (
    <section
      className="hero"
       style={{
    backgroundImage: `
      linear-gradient(rgba(1, 58, 64, 0.9), rgba(1, 58, 64, 0.5)),
      url(${heroBg})
    `
  }}
    >
      <div className="overlay"></div>

      <div className="heroContent">
        {/* LEFT SIDE */}
        <div className="left">
          <h1>
            We build <span>Premium Websites</span><br />
            Starting From $199
          </h1>

          <ul>
            <li>Bring the world to your websites</li>
            <li>Responsive and User-centric websites</li>
            <li>Reach and grow your audience</li>
            <li>Complete 100% ownership</li>
          </ul>

          <div className="ctaButtons">
            <button className="phoneBtn">+1-585-566-2070</button>
            <button className="whatsappBtn">+1-585-566-2070</button>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="formBox">
          <h3>
            Looking for <strong>E-Commerce</strong> Development Services?
          </h3>

          <input placeholder="Full Name" />
          <input placeholder="Email*" />

          <div className="mobileRow">
            <select>
              <option>USA (+1)</option>
            </select>
            <input placeholder="Mobile Number" />
          </div>

          <textarea placeholder="To help us understand better, enter a brief description about your project."></textarea>

          <button className="submit">SUBMIT</button>
        </div>
      </div>
    </section>
  );
}