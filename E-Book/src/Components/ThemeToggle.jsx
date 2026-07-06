import { useEffect, useState } from 'react';

// Dark by default; remembered per browser. Flips data-theme on <html>.
export function ThemeToggle() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      className="theme-toggle"
      title="Switch theme"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
    >
      {dark ? '☀️' : '🌙'}
    </button>
  );
}
