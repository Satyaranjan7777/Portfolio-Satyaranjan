import { useEffect } from 'react';

export const SOLAR_AMBER_THEME = { 
  id: 'amber', 
  name: 'Solar Amber', 
  class: 'theme-amber', 
  color: '#f59e0b', 
  secondaryColor: '#f97316',
  tertiaryColor: '#eab308',
  previewColor: 'bg-amber-500',
  calendarTheme: {
    dark: ['#150F0B', '#78350f', '#b45309', '#f59e0b', '#fcd34d'],
    light: ['#150F0B', '#78350f', '#b45309', '#f59e0b', '#fcd34d']
  }
};

export const THEMES = [SOLAR_AMBER_THEME];

export const useTheme = () => {
  useEffect(() => {
    const root = document.documentElement;
    // Clear any previous theme classes and enforce Solar Amber
    root.classList.remove('theme-emerald', 'theme-cyberpunk', 'theme-rose');
    root.classList.add('theme-amber');
    
    try {
      localStorage.setItem('portfolio-theme', 'amber');
    } catch {
      // Ignore in private browsing
    }
  }, []);

  return {
    theme: 'amber',
    setTheme: () => {},
    themes: THEMES,
    currentThemeObj: SOLAR_AMBER_THEME
  };
};
