import React from "react";
import { Navbar } from "./Components/Navbar";
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import { Home } from "./Pages/Home";
import { About } from "./Pages/About";
import { Contact } from "./Pages/Contact";

const App = () => {
  return (
    <div>
      <Navbar />
      <div className="p-8 top-50% left-50% flex justify-center absolute text-center">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      </div>
    </div>
  );
};

export default App;
