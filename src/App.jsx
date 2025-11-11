import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Characters from "./pages/Characters";
import Crews from "./pages/Crews";
import Boats from "./pages/Boats";
import Header from "./components/Header";
export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Characters" element={<Characters />} />
        <Route path="/Crews" element={<Crews />} />
        <Route path="/Boats" element={<Boats />} />
      </Routes>
    </>
  );
}
