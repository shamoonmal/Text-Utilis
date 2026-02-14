import React, { useState } from "react";
import "./App.css";
import About from "./components/About";
import Navbar from "./components/Navbar";
import Text from "./components/Text";
import Alert from "./components/Alert";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const [Mode, setMode] = useState("light");
  const [alarm, setAlarm] = useState(null);
  const [myColor, setColor] = useState("#ffffff");

  // Dark / Light Mode
  const EnableMode = () => {
    if (Mode === "light") {
      setMode("dark");
      ShowAlert("success", "Dark Mode has been enabled");
    } else {
      setMode("light");
      ShowAlert("success", "Light Mode has been enabled");
    }
  };

  // Alert
  const ShowAlert = (type, message) => {
    setAlarm({ type, message });
    setTimeout(() => {
      setAlarm(null);
    }, 2000);
  };

  // Background Color
  const setBgColor = (e) => {
    const bgColor = e.target.value;
    setColor(bgColor);
    document.body.style.backgroundColor = bgColor;
  };

  return (
    <BrowserRouter>
      <Navbar
        titlename="TextUtils"
        about="About Us"
        Mode={Mode}
        EnableMode={EnableMode}
        setBgColor={setBgColor}
        myColor={myColor}
      />

      <Alert alert={alarm} />

      <div className="container my-3">
        <Routes>
          <Route
            path="/text"
            element={
              <Text
                heading="Enter the text to analyze below"
                ShowAlert={ShowAlert}
                myColor={myColor}
              />
            }
          />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
