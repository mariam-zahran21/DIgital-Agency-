import { useEffect, useState } from 'react';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import LatestWork from './components/LatestWork';
import Service from './components/Services';
import Team from './components/Team';

const STORAGE_KEY = 'digital-agency-theme';

const getInitialTheme = () => {
  if (typeof window === 'undefined') {
    return 'light';
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY);

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  const prefersDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDarkMode ? 'dark' : 'light';
};

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;

    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, theme);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-[#fff7f5] text-[#212121] transition-colors duration-300 dark:bg-[#0f172a] dark:text-[#f5efe9]">
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="home" className="pt-24">
        <Hero />
      </main>

      <Service />
      <LatestWork />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;