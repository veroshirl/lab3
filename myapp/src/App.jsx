import React, { useEffect } from "react";
import Navigation from "./components/navigation";
import Hero from "./components/hero";
import Projects from "./components/projects";
import Contact from "./components/contact";

function App() {

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .project-card:hover {
        transform: translateY(-10px);
        transition: 0.3s;
      }
    `;
    document.head.appendChild(style);
  }, []);

  return (
    <>
      <Navigation />
      <Hero />
      <Projects />
      <Contact />
    </>
  );
}

export default App;