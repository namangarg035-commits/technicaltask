import "../styles/smartApproach.css";
import { FaLightbulb, FaClipboardList, FaPenNib, FaCode, FaVial, FaRocket } from "react-icons/fa";

export default function SmartApproach() {
const steps = [
  {
    icon: <img src="/icons/e-commerce-web-dev/bulb.svg" alt="Idea" />,
    title: "Idea",
    desc: "Everything starts with your idea. Let us know what you want and we can begin."
  },
  {
    icon: <img src="/icons/e-commerce-web-dev/Analysis.svg" alt="Analysis" />,
    title: "Analysis",
    desc: "Requirements gathering and then suggest a solution that will meet their goals."
  },
  {
    icon: <img src="/icons/e-commerce-web-dev/graphic.svg" alt="Graphic" />,
    title: "Graphic",
    desc: "Creating a simple and consistent user interface for an excellent experience."
  },
  {
    icon: <img src="/icons/e-commerce-web-dev/development.svg" alt="Development" />,
    title: "Development",
    desc: "UIUX Integration and developing both the attractive front-end and solid back-end."
  },
  {
    icon: <img src="/icons/e-commerce-web-dev/Testing.svg" alt="Testing" />,
    title: "Testing",
    desc: "Test site development and put it into diverse testing processes for intense testing."
  },
  {
    icon: <img src="/icons/e-commerce-web-dev/Launched.svg" alt="Launch" />,
    title: "Launch",
    desc: "After we get your approval, we finally launched your custom-made website."
  }
];

  return (
    <section className="smartSection">
      <div className="smartHeader">
        <div className="left">
          <h2>
            Our Smart Approach For <br />
            <span>E-Commerce</span> Web Development
          </h2>
        </div>
        <div className="right">
          <p>
            Transforming Ideas into Online Success with Smart
            <strong> E-Commerce</strong> Solutions
          </p>
        </div>
      </div>

      <div className="smartGrid">
        {steps.map((step, index) => (
          <div key={index} className="smartCard">
            <div className="icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}