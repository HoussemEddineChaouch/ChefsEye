import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import HeroSection from "./HeroSection";
import Footer from "./Footer";
import About from "./About";
import Presentation from "./Presentation";
import Hero from "./Hero";
import GithubCard from "./GithubCard";

function App() {
  return (
    <div className="App relative min-h-screen flex flex-col">
      <div className="flex-grow">
        <Hero />
        <Routes>
          <Route index element={<HeroSection />} />
          <Route path="/github" element={<GithubCard />} />
          <Route path="/about" element={<About />} />
          <Route path="/presentation" element={<Presentation />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
