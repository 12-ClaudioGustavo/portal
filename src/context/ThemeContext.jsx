import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(() => {
    // Recuperar tema do localStorage ou usar 'dark' como padrão
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'dark';
  });

  const themes = {
    dark: {
      bg: "#0A0C10",
      surface: "#111318", 
      card: "#13161D",
      border: "#1E2330",
      borderHover: "#2D3448",
      text: "#F1F5FF",
      muted: "#6B7394",
      subtle: "#1A1F2E",
      blue: "#3B82F6",
      blueLight: "#60A5FA",
      blueDim: "rgba(59,130,246,0.12)",
      blueBright: "#2563EB",
      positive: "#10B981",
      negative: "#F43F5E",
      positiveDim: "rgba(16,185,129,0.1)",
      negativeDim: "rgba(244,63,94,0.1)",
      warning: "#F59E0B",
      warningDim: "rgba(245,158,11,0.1)",
      inputBg: "#0D1017",
    },
    light: {
      bg: "#F8FAFF",
      surface: "#FFFFFF",
      card: "#FFFFFF",
      border: "#E4E9F4",
      borderHover: "#C9D5EE",
      text: "#0D1025",
      muted: "#7B87A8",
      subtle: "#F0F4FF",
      blue: "#2563EB",
      blueLight: "#3B82F6",
      blueDim: "rgba(37,99,235,0.08)",
      blueBright: "#1D4ED8",
      positive: "#059669",
      negative: "#E11D48",
      positiveDim: "rgba(5,150,105,0.08)",
      negativeDim: "rgba(225,29,72,0.08)",
      warning: "#D97706",
      warningDim: "rgba(217,119,6,0.08)",
      inputBg: "#F8FAFF",
    },
  };

  const toggleTheme = () => {
    const newMode = mode === 'dark' ? 'light' : 'dark';
    setMode(newMode);
    localStorage.setItem('theme', newMode);
  };

  const setTheme = (themeMode) => {
    if (themeMode === 'dark' || themeMode === 'light') {
      setMode(themeMode);
      localStorage.setItem('theme', themeMode);
    }
  };

  // Aplicar tema ao document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  const value = {
    mode,
    themes,
    theme: themes[mode],
    toggleTheme,
    setTheme,
    isDark: mode === 'dark',
    isLight: mode === 'light'
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
