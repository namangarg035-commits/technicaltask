import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Technologies from "./components/Technologies";
import Process from "./components/Process";
import Packages from "./components/Packages";
import Sales from "./components/SalesSection";
import HelpSection from "./components/HelpSection";
import SmartApproach from "./components/SmartApproach";

import ProcessSection from "./components/ProcessSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div >
      <Navbar />
      <Hero />
      <Sales />
      <Services />
      <HelpSection />
      <Portfolio />
      <Technologies />
      <SmartApproach />
      <ProcessSection />
      <Packages />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;