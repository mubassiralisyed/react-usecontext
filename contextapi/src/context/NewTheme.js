import { createContext, useContext } from "react";

export const NewThemeContext = createContext({
  theme: "light",
  darkMode: () => {},
  lightMode: () => {},
});

export const NewThemeProvider = NewThemeContext.Provider;

export default function useNewTheme() {
  return useContext(NewThemeContext);
}
