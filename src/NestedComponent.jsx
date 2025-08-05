import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext.jsx";

const NestedComponent = () => {
  const { theme } = useContext(ThemeContext);

  const style = {
    backgroundColor: theme === "light" ? "#f0f0f0" : "#333333",
    color: theme === "light" ? "#000000" : "#ffffff",
    padding: "20px",
    marginTop: "20px",
    borderRadius: "8px",
  };

  return (
    <div style={style}>
      <h3>I am a nested component</h3>
      <p>Current Theme: {theme}</p>
    </div>
  );
};

export default NestedComponent;
