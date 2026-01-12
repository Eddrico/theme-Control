// Todo: Create & manage context in this file
import React from "react";

export const ThemeContext = React.createContext({
  theme: "light",
  toggleTheme: () => {},
});

export default function ThemeContextProvider({ children }) {
  // Todo: Add the component code (incl. dynamic context value)
  const [theme, setTheme] = React.useState("light");
  function toggleTheme() {
    setTheme((oldTheme) => {
      return oldTheme == "light" ? "dark" : "light";
    });
  }
  const themeCtrl = {
    theme: theme,
    toggleTheme: toggleTheme,
  };
  return (
    <ThemeContext.Provider value={themeCtrl}>{children}</ThemeContext.Provider>
  );
}
