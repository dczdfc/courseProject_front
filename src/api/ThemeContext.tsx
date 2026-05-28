import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "./axios";

type ThemeContextType = {
  backgroundColor: string;
  setBackgroundColor: (
    color: string
  ) => void;
};

const ThemeContext =
  createContext<ThemeContextType>({
    backgroundColor: "#f4f5f7",
    setBackgroundColor: () => {},
  });

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [
    backgroundColor,
    setBackgroundColor,
  ] = useState("#f4f5f7");

  useEffect(() => {
    loadTheme();
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--app-bg",
      backgroundColor
    );
  }, [backgroundColor]);

  async function loadTheme() {
    const token =
      localStorage.getItem("token");

    if (!token) return;

    try {
      const res =
        await api.get("/UserSettings");

      if (res.data.color) {
        setBackgroundColor(
          res.data.color
        );
      }
    } catch {}
  }

  return (
    <ThemeContext.Provider
      value={{
        backgroundColor,
        setBackgroundColor,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(
    ThemeContext
  );
}