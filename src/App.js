import React from "react";
import { Routes, Route } from "react-router-dom";
import BookingPage from "./components/BookingPage";
import ConfirmedBooking from "./components/ConfirmedBooking";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="site-header">
        <h1>Little Lemon</h1>
      </header>
      <Routes>
        <Route path="/" element={<BookingPage />} />
        <Route path="/booking-confirmed" element={<ConfirmedBooking />} />
      </Routes>
    </div>
  );
}

export default App;
