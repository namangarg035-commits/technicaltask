import "../styles/portfolio.css";

import img1 from "../assets/image1.png";
import img2 from "../assets/image2.png";
import img3 from "../assets/image3.png";
import img4 from "../assets/image4.png";
import img5 from "../assets/image5.png";
import img6 from "../assets/image6.png";
import img7 from "../assets/image7.png";
import img8 from "../assets/image8.png";

export default function Portfolio() {
  const projects = [
    { img: img1, title: "Kick-eez", tags: ["B2B", "Recoil Pads"] },
    { img: img2, title: "Slides 365", tags: ["D2C", "E-Commerce"] },
    { img: img3, title: "2ndamendmentguns", tags: ["E-Commerce", "Firearms"] },
    { img: img4, title: "2ndamendmentarmory", tags: ["E-Commerce", "Firearms"] },
    { img: img5, title: "Servapure", tags: ["E-Commerce", "D2C"] },
    { img: img6, title: "Top Brass Tactical", tags: ["E-Commerce", "Tactical Gear"] },
    { img: img7, title: "Sight and Scopes", tags: ["B2B", "Drop Shipping"] },
    { img: img8, title: "Black Rhino Concealment", tags: ["D2C", "Kydex Holsters"] },
  ];

  return (
    <section className="portfolioSection">
      <p className="smallTitle" style={{ fontWeight: 500, color: "#101010" }} >Our Work</p>
      <h2>Recent Websites We've Launched</h2>
      <p className="subtitle">View some of our recent websites below.</p>

      <div className="portfolioGrid">
        {projects.map((project, index) => (
          <div key={index} className="portfolioCard">
            <img src={project.img} alt={project.title} />

            <div className="overlay">
              <div className="tags">
                {project.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
              <h3>{project.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}