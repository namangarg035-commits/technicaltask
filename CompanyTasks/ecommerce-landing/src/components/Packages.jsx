import "../styles/package.css";

export default function Packages() {
  const packages = [
    {
      title: "E-Commerce Website",
      subtitle: "Package",
      price: "$699",
      oldPrice: "$1599",
      features: [
        "Upto 15 Unique Pages Website",
        "Conceptual and Dynamic Website",
        "Content Management System (CMS)",
        "Mobile Responsive",
        "Easy Product Search",
        "Product Reviews",
        "Up To 100 Products",
        "Unlimited Categories",
        "Shopping Cart Integration"
      ]
    },
    {
      title: "Pro E-Commerce Website",
      subtitle: "Package",
      price: "$899",
      oldPrice: "$2999",
      features: [
        "Unlimited Pages",
        "Unlimited Categories",
        "Unlimited Revisions",
        "Online Payment Integration",
        "Sales And Inventory Management",
        "Product Reviews",
        "Product Support Forum",
        "jQuery Slider Banner",
        "Up to 10 Custom Made Banner Designs"
      ]
    },
    {
      title: "Titanium Website",
      subtitle: "Package",
      price: "$1099",
      oldPrice: "$3663",
      features: [
        "Unlimited Pages",
        "Unlimited Categories",
        "Unlimited Revisions",
        "Online Payment Integration",
        "Sales And Inventory Management",
        "Product Reviews",
        "Product Support Forum",
        "jQuery Slider Banner",
        "Up to 10 Custom Made Banner Designs"
      ]
    }
  ];

  return (
    <section className="packagesSection">
      <h2>Our Packages</h2>

      <div className="packagesGrid">
        {packages.map((pkg, index) => (
          <div key={index} className="packageCard">

            <div className="cardHeader">
              <h3>{pkg.title}</h3>
              <span>{pkg.subtitle}</span>
            </div>

            <div className="priceBar">
              <h4>
                {pkg.price} <span>Only</span>
                <del>{pkg.oldPrice}</del>
              </h4>
            </div>

            <ul className="featureList">
              {pkg.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>

            <div className="cardFooter">
              <button>START PROJECT →</button>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}