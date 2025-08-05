import React, { useContext } from "react";
import { ThemeProvider, ThemeContext } from "./ThemeContext.jsx";
import NestedComponent from "./NestedComponent.jsx";

function MainComponent() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const appStyle = {
    backgroundColor: theme === "light" ? "#ffffff" : "#1e1e1e",
    color: theme === "light" ? "#000000" : "#ffffff",
    minHeight: "100vh",
    padding: "20px",
    textAlign: "center",
  };

  return (
    <div style={appStyle}>
      <h1>Theme Toggle App</h1>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <NestedComponent />
    </div>
  );
}

const App = () => (
  <ThemeProvider>
    <MainComponent />
  </ThemeProvider>
);

export default App;
