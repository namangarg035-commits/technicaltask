import "../styles/salesSection.css";
import graph from "../assets/graph.svg";

export default function SalesSection() {
  return (
    <section className="salesSection">
      <div className="salesContainer">

        {/* LEFT CONTENT */}
        <div className="salesLeft">
          <h2>
            <strong>Boost Sales</strong> With Custom eCommerce
            Website Development Services
          </h2>

          <p>
            Established in 2017, Kushel Digi Solutions has persistently grown
            its expertise and helped e-commerce businesses launch, revamp,
            migrate, and expand their digital presence. Work with the best
            e-commerce developers skilled in modern tech stacks, UI/UX
            designers, and business consultants.
          </p>

          <button className="contactBtn">
            CONTACT US TODAY
          </button>
        </div>

        {/* RIGHT GRAPH IMAGE */}
        <div className="salesRight">
          <div className="graphCard">
            <img src={graph} alt="Sales Graph" />
          </div>
        </div>

      </div>
    </section>
  );
}