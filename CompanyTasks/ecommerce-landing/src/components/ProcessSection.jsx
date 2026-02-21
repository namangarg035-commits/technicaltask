import "../styles/processSection.css";
import processImg from "../assets/process-image.jpg"; // your image

export default function ProcessSection() {
  return (
    <section className="processSection">

      {/* HEADER */}
      <div className="processHeader">
        <p className="smallTitle">HOW IT WORKS</p>
        <h2>Our Process</h2>
      </div>

      {/* PHASE NAVIGATION */}
      <div className="phaseNav">

        <div className="phase active">
          <img src="/icons/our process/search.svg" alt="" />
          <span>Discovery Phase</span>
        </div>

        <div className="phase">
          <img src="/icons/our process/StrategyPhase.svg" alt="" />
          <span>Strategy Phase</span>
        </div>

        <div className="phase">
          <img src="/icons/our process/DesignPhase.svg" alt="" />
          <span>Design Phase</span>
        </div>

        <div className="phase">
          <img src="/icons/our process/code.svg" alt="" />
          <span>Development Phase</span>
        </div>

        <div className="phase">
          <img src="/icons/our process/QualityAssurancePhase.svg" alt="" />
          <span>Quality Assurance Phase</span>
        </div>

        <div className="phase">
          <img src="/icons/our process/LaunchAndSupportPhase.svg" alt="" />
          <span>Launch & Support Phase</span>
        </div>

      </div>

      {/* MAIN CONTENT */}
      <div className="processContent">
        <div className="processLeft">
          <h3>Discover Phase</h3>
          <p>
            The Discover Phase is all about understanding the unique needs,
            goals, and challenges of your e-commerce business. This phase ensures
            that we have a solid foundation to create a website that aligns with
            your vision and drives measurable results.
          </p>

          <button className="connectBtn">
            LET'S CONNECT →
          </button>
        </div>

        <div className="processRight">
          <img src={processImg} alt="Process" />
        </div>
      </div>

    </section>
  );
}