import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ShortenerPage from "./pages/ShortenerPage";
import StatsPage from "./pages/StatsPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ShortenerPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/:shortCode" element={<RedirectHandler />} />
      </Routes>
    </Router>
  );
}

const RedirectHandler = () => {
  const shortCode = window.location.pathname.substring(1);
  const urls = JSON.parse(localStorage.getItem("urls") || "[]");
  const found = urls.find(u => u.shortCode === shortCode);

  if (found && new Date(found.expiry) > new Date()) {
    // record click
    found.clicks.push({
      timestamp: new Date().toISOString(),
      referrer: document.referrer || "Direct",
      location: "Unknown" // (could integrate API later)
    });
    localStorage.setItem("urls", JSON.stringify(urls));
    window.location.href = found.longUrl;
  } else {
    return <h2>Link expired or not found</h2>;
  }

  return null;
};

export default App;
