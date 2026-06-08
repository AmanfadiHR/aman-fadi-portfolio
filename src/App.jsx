import Navbar from "./components/Navbar";
import SmoothScroll from "./components/SmoothScroll";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Toolkit from "./sections/Toolkit";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";

function App() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <Hero />
      <About />
      <Toolkit />
      <Experience />
      <Projects />
      <Certifications />
      <Contact />
    </>
  );
}

export default App;