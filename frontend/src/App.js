import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./Home";
import ModelInfo from "./ModelInfo";
import "./App.css";
import Navbar from "./Navbar";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" index element={<HomePage />} />
        <Route path="/model" element={<ModelInfo />} />
      </Routes>
    </div>
  );
}

export default App;
