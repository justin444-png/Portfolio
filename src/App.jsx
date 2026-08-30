import React from "react";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Stack from "./components/Stack.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="pf-root">
      <ScrollProgress />
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Stack />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
