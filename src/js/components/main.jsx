import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../../styles/index.css";

function SimpleCounter({ digitFour, digitThree, digitTwo, digitOne }) {
  return (
    <div className="bigCounter">
      <div className="calendar">
        <i className="fa-regular fa-clock" style={{ fontSize: "60px", color: "#007bff" }}></i>
      </div>
      <div className="four">{digitFour}</div>
      <div className="three">{digitThree}</div>
      <div className="two">{digitTwo}</div>
      <div className="one">{digitOne}</div>
    </div>
  );
}

function App() {
  const [counter, setCounter] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null); // keeps track of the running interval

 
  const startCounter = () => {
    if (!isRunning) {
      setIsRunning(true);
      intervalRef.current = setInterval(() => {
        setCounter((prev) => prev + 1);
      }, 1000);
    }
  };


  const stopCounter = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
  };

 
  const resetCounter = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setCounter(0);
  };

 
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  // split counter into digits
  const four = Math.floor(counter / 1000);
  const three = Math.floor((counter / 100) % 10);
  const two = Math.floor((counter / 10) % 10);
  const one = Math.floor(counter % 10);

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <SimpleCounter
        digitOne={one}
        digitTwo={two}
        digitThree={three}
        digitFour={four}
      />

      <div style={{ marginTop: "1.5rem" }}>
        <button className="btn btn-success me-2" onClick={startCounter}>
          Start / Resume
        </button>
        <button className="btn btn-warning me-2" onClick={stopCounter}>
          Stop
        </button>
        <button className="btn btn-danger" onClick={resetCounter}>
          Reset
        </button>
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById("app"));
root.render(<App />);
