import React, { createContext, useContext, useState, useMemo } from 'react';

const lightColors = {
  background: '#f5f7fb',
  card: '#ffffff',
  text: '#0f172a',
  muted: '#64748b',
  border: '#e2e8f0',
  primary: '#2563eb',
  primaryText: '#ffffff',
  danger: '#dc2626',
  success: '#16a34a',
  warning: '#f59e0b',
  inputBg: '#ffffff',
};

const darkColors = {
  background: '#0b1220',
  card: '#111a2e',
  text: '#f1f5f9',
  muted: '#94a3b8',
  border: '#1f2a44',
  primary: '#3b82f6',
  primaryText: '#ffffff',
  danger: '#ef4444',
  success: '#22c55e',
  warning: '#fbbf24',
  inputBg: '#0f1729',
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children, initialScheme }) {
  const [isDark, setIsDark] = useState(initialScheme === 'dark');
  const value = useMemo(
    () => ({ isDark, toggle: () => setIsDark((v) => !v), colors: isDark ? darkColors : lightColors }),
    [isDark]
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
