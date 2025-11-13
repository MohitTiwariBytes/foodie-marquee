import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home/Home";
import ReactLenis from "lenis/react";

function App() {
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 944);
  useEffect(() => {
    const handleResize = () => setIsSmallScreen(window.innerWidth < 944);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <>
      <ReactLenis root>
        <BrowserRouter>
          {isSmallScreen ? (
            <div className="notice">
              <span>
                Your screen size is too small unfortunately :( please switch to
                your laptop!
              </span>
            </div>
          ) : (
            <Routes>
              <Route exact path="/" element={<Home />} />
            </Routes>
          )}
        </BrowserRouter>
      </ReactLenis>
    </>
  );
}

export default App;
