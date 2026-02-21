import "../styles/services.css";

export default function Services() {
  return (
    <section className="servicesSection">

      {/* SECTION HEADING */}
      <div className="servicesHeader">
        <h2>Our <span>E-Commerce</span> Development Service</h2>
        <p>
          Unlock a complete range of E-commerce website development services
          that will change the way people perceive your brand.
        </p>
      </div>

      {/* SERVICE BLOCK 1 */}
      <div className="serviceBlock">
        <div className="serviceLeft">
          <h3>Digital Transformation</h3>
          <ul>
            <li>Ecommerce Audit & Strategy</li>
            <li>Scalability Roadmap</li>
            <li>Ecommerce Platform Selection</li>
            <li>Streamlined Tech Stack</li>
          </ul>
        </div>

        <div className="serviceRight">
          <p>
            Your business deserves to thrive in the digital age. 
            Digital transformation helps you harness technology to optimize processes, 
            enhance customer experiences, and stay ahead of the competition. 
            Whether you're modernizing legacy systems or integrating Al, we help you future-proof your business.
          </p>

          <h4>Key Benefits:</h4>
          <ul className="benefits">
            <li>Boost efficiency and productivity</li>
            <li>Enhance customer engagement and satisfation</li>
            <li>Leverage data for smarter decision-making</li>
            <li>Foster innovation and agility</li>
          </ul>
        </div>
      </div>

      {/* SERVICE BLOCK 2 */}
     <div className="serviceBlock light" style={{ backgroundColor: "#F0F8FF" }}>
        <div className="serviceLeft">
          <h3>Store Design & Development</h3>
          <ul>
            <li>Ecommerce Store UI/UX</li>
            <li>Theme-Based Development</li>
            <li>Custom Shopify Development</li>
            <li>Custom BigCommerce Development</li>
          </ul>
        </div>

        <div className="serviceRight">
          <p>
            At Kushel Digi Solutions, we specialize in crafting e-commerce stores that captivate, convert, and drive growth. 
            Our Store Design & Development services are tailored to bring your vision to life while ensuring a seamless and engaging shopping experience for your customers.
          </p>

          <h4>Key Benefits:</h4>
          <ul className="benefits">
            <li>Customized Design</li>
            <li>User-Centric Experience</li>
            <li>Mobile Optimization</li>
            <li>SEO-Friendly Structure</li>
            <li>Fast Load Times</li>
          </ul>
        </div>
      </div>

      {/* SERVICE BLOCK 3 */}
      <div className="serviceBlock " style={{ backgroundColor: "#F5F5F5" }}>
        <div className="serviceLeft">
          <h3>Platform Migration</h3>
          <ul>
            <li>Magento to Shopify</li>
            <li>Shopify to BigCommerce</li>
            <li>BigCommerce to Shopify</li>
            <li>Shopify to Magento</li>
          </ul>
        </div>

        <div className="serviceRight">
          <p>
            Platform migration refers to the process of moving a website, application, or data from one platform to another. 
            This could involve transitioning from one e-commerce platform to another, upgrading to a new CMS, or shifting to a cloud-based infrastructure.
            The goal is to enhance performance, scalability, and security while ensuring minimal disruption to business operations.
          </p>

          <h4>Key Benefits:</h4>
          <ul className="benefits">
            <li>Enhanced Performance and Speed</li>
            <li>Scalability</li>
            <li>Improved Security</li>
            <li>Better User Experience</li>
            <li>Access to Advanced Features</li>
            <li>Cost Efficiency</li>
          </ul>
        </div>
      </div>

      {/* SERVICE BLOCK 4 */}
      <div className="serviceBlock" style={{ backgroundColor: "#FFF5E6" }}>
        <div className="serviceLeft">
          <h3>Custom Tech Stack Development</h3>
          <ul>
            <li>Checkout Customisation</li>
            <li>Custom Tech Stack</li>
            <li>Operations Automation</li>
            <li>Cloud Migration</li>
          </ul>
        </div>

        <div className="serviceRight">
          <p>
            In today's fast-paced digital landscape, businesses require tailored solutions that align with their unique goals, operational workflows, and growth ambitions. 
            Custom tech stack development involves designing and implementing a suite of technologies curated specifically for a company's needs, ensuring maximum efficiency, scalability, and competitive advantage.

          </p>

          <h4>Key Benefits:</h4>
          <ul className="benefits">
            <li>Tailored to Business Needs</li>
            <li>Scalability and Flexibility</li>
            <li>Cost-Effectiveness</li>
            <li>Security and Compliance</li>
            <li>Improved Integration</li>
          </ul>
        </div>
      </div>

      {/* SERVICE BLOCK 5 */}
      <div className="serviceBlock " style={{ backgroundColor: "#FFF5F4" }}>
        <div className="serviceLeft">
          <h3>Third Party Integration</h3>
          <ul>
            <li>Payment Gateways</li>
            <li>Shipping Solutions</li>
            <li>Customer Support Tools</li>
          </ul>
        </div>

        <div className="serviceRight">
          <p>
            Third-party integration allows your e-commerce website to seamlessly connect with external platforms, tools, and services to enhance functionality, improve user experience, and optimize operations. 
            From payment gateways and shipping providers to marketing tools and CRM systems, integrating the right solutions can streamline processes and drive growth.
          </p>

          <h4>Key Benefits:</h4>
          <ul className="benefits">
            <li>Enhanced User Experience</li>
            <li>Streamlined Operations</li>
            <li>Improved Marketing Efficiency</li>
            <li>Scalability and Flexibility</li>
            <li>Data-Driven Insights</li>
            <li>Faster Development and Deployment</li>
          </ul>
        </div>
      </div>

      {/* SERVICE BLOCK 6 */}
      <div className="serviceBlock" style={{ backgroundColor: "#F5F9FF" }}>
        <div className="serviceLeft">
          <h3>App Development</h3>
          <ul>
            <li>iOS App Development</li>
            <li>Android App Development</li>
            <li>Cross Platform App Development</li>
        
          </ul>
        </div>

        <div className="serviceRight">
          <p>
            In today's digital marketplace, having a seamless, user-friendly, and feature-rich e-commerce app is essential for driving sales and enhancing customer experience.
            At Kushel Digi Solutions, 
            we specialize in developing innovative e-commerce applications tailored to meet your business goals and customer needs.
          </p>

          <h4>Key Benefits:</h4>
          <ul className="benefits">
            <li>User-Friendly Interface</li>
            <li>Advanced Search and Filters</li>
            <li>Secure Checkout and Multiple Payment Options</li>
            <li>Wishlist and Cart Management</li>
            <li>Product Reviews and Ratings</li>
            <li>Real-Time Analytics</li>
          </ul>
        </div>
      </div>

      {/* FINAL BUTTON */}
      <div className="servicesCTA">
        <button>START YOUR PROJECT →</button>
      </div>

    </section>
  );
}