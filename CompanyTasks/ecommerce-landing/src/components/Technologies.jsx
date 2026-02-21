import "../styles/technologies.css";

export default function Technologies() {
const techs = [
  {
    image: "/icons/technologies/Shopify_Logo.svg",
    desc: "Over 4.4 million businesses are thriving on Shopify. Let’s put your business right at the top with our powerful Shopify stores and mobile Apps."
  },
  {
    image: "/icons/technologies/Magento_Logo.svg",
    desc: "Big brands are thriving with Magento stores. We can build a feature-rich Magento 2 store for you to lead and scale online."
  },
  {
    image: "/icons/technologies/BigCommerce_Logo.svg",
    desc: "Sell smarter, not harder with BigCommerce! We build easy-to-use stores that grab attention and crush the competition."
  },
  {
    image: "/icons/technologies/WooCommerce_Logo.svg",
    desc: "Flexible and scalable WooCommerce stores built to enhance performance and drive online growth."
  },
  {
    title: "Custom Commerce",
    desc: "Headless commerce transforms e-commerce by decoupling the front-end design from back-end functionality."
  },
  {
    title: "Headless",
    desc: "Modern headless commerce solutions designed for flexibility, speed, and enhanced customer experience."
  }
];

  return (
    <section className="techSection">
      <div className="techHeader">
        <p className="smallTitle" style={{ fontWeight: 500, color: "#15202E" }}>Technologies We Use</p>
        <div className="underline"></div>
        <h2>Building Tech-Driven Ecommerce Stores</h2>
      </div>

      <div className="techGrid">
       {techs.map((tech, index) => (
  <div className="techCard" key={index}>

    {tech.image ? (
      <img
        src={tech.image}
        alt="technology"
        style={{ width: "120px" }}
      />
    ) : (
      <h3>{tech.title}</h3>
    )}

    <p>{tech.desc}</p>

  </div>
))}
      </div>
    </section>
  );
}