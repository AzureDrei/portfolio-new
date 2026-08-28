import { useState } from "react";
import Hero from "./components/Hero/Hero.jsx";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects.jsx";

import "./App.css";

function App() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
    </>
  );
}

export default App;
