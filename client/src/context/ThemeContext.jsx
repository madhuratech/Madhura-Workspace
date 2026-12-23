import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

// Automatically expire winter/holiday theme on January 2, 2027 (00:00:00 local time)
export const WINTER_EXPIRY_DATE = new Date(2027, 0, 2, 0, 0, 0);

export const isWinterSeasonActive = () => Date.now() < WINTER_EXPIRY_DATE.getTime();

export const ThemeProvider = ({ children }) => {
  // Check local storage or system preference on load
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    return 'light';
  });

  const [isWinterSeason, setIsWinterSeason] = useState(() => isWinterSeasonActive());
  const [winterPref, setWinterPref] = useState(() => {
    const saved = localStorage.getItem('winterMode');
    return saved === null ? true : saved === 'true';
  });

  const winterMode = isWinterSeason && winterPref;

  useEffect(() => {
    if (!isWinterSeason) return;
    const msUntilExpiry = WINTER_EXPIRY_DATE.getTime() - Date.now();
    if (msUntilExpiry <= 0) {
      setIsWinterSeason(false);
      return;
    }
    // Schedule automatic revert if app stays open across Jan 2, 2027 (cap at ~24 days for setTimeout)
    if (msUntilExpiry <= 2147483647) {
      const timer = setTimeout(() => setIsWinterSeason(false), msUntilExpiry);
      return () => clearTimeout(timer);
    }
  }, [isWinterSeason]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (winterMode) {
      root.classList.add('winter-theme');
    } else {
      root.classList.remove('winter-theme');
    }
    if (isWinterSeason) {
      localStorage.setItem('winterMode', String(winterPref));
    }
  }, [winterMode, winterPref, isWinterSeason]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleWinterMode = () => {
    if (!isWinterSeason) return;
    setWinterPref(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, winterMode, isWinterSeason, toggleWinterMode }}>
      {children}
    </ThemeContext.Provider>
  );
};
