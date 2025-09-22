
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from '../src/components/Header'


import LandingPage from "./pages/LandingPage";
import FaqPage from "./pages/FAQ";

export default function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/faqs" element={<FaqPage />} />
      </Routes>
    </Router>
  );
}
