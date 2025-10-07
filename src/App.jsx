import React from "react";
import { useEffect } from "react";
import { useState } from "react";

function App() {
  const colors = ["white", "black"];
  const [color, setColor] = useState(0);
  
  useEffect(() => {
    document.body.style.background = colors[color];
  });

  const ChangeColor = () => {
    setColor((prev) => (prev + 1) % colors.length);
  };
  return (
    <div>
      <button onClick={ChangeColor}>ChangeColor</button>
    </div>
  );
}

export default App;
