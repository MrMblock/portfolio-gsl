import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./sections/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import About from  "./sections/About.jsx";
import Projects from "./sections/Projects.jsx";
import Experience from "./sections/Experience.jsx";
import Terminal from "./sections/terminal/Terminal.jsx";
import RouteTransition from "./components/RouteTransition.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <RouteTransition>
        <Routes>
          <Route path="/" element={
            <main className="max-w-7xl mx-auto">
              <Navbar/>
              <Hero />
              <About />
              <Projects />
              <Experience />
            </main>
          } />
          <Route path="/terminal" element={<Terminal />} />
        </Routes>
      </RouteTransition>
    </BrowserRouter>
  )
}

export default App