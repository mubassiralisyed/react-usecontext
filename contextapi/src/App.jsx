import { useEffect, useState } from "react";
import "./App.css";
import { ThemeProvider } from "./context/ThemeContext";
import { ThemeButton } from "./components/ThemeButton";
import Card from "./components/Card";
import { NewThemeProvider } from "./context/NewTheme";

function App() {
  // const [themeMode, setThemeMode] = useState("light");
  // const darkTheme = () => setThemeMode("dark");
  // const lightTheme = () => setThemeMode("light");

  // useEffect(() => {
  //   document.querySelector("html").classList.remove("dark", "light");
  //   document.querySelector("html").classList.add(themeMode);
  // }, [themeMode]);
  const [theme, setTheme] = useState("light");
  const darkMode = () => setTheme("dark");
  const lightMode = () => setTheme("light");
  useEffect(() => {
    document.querySelector("html").classList.remove("dark", "light");
    document.querySelector("html").classList.add(theme);
  }, [theme]);
  return (
    <NewThemeProvider value={{ theme, darkMode, lightMode }}>
      <div className="flex flex-wrap min-h-screen items-center">
        <div className="w-full">
          <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
            <ThemeButton />
          </div>

          <div className="w-full max-w-sm mx-auto">
            <Card />
          </div>
        </div>
      </div>
    </NewThemeProvider>
  );
}

export default App;
