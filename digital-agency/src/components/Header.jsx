import { useEffect, useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa6';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Latest Work', href: '#latest-work' },
  { label: 'Meet the Team', href: '#meet-the-team' },
  { label: 'Contact Us', href: '#contact' },
];

function Header({ theme, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/70 shadow-[0_12px_40px_rgba(33,33,33,0.08)] backdrop-blur-xl dark:bg-[#111827]/75'
          : 'bg-transparent backdrop-blur-md'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between animate-[fadeInDown_0.5s_ease-out]">
          <a href="#home" className="flex items-center gap-3" aria-label="CodeHer home">
            <img
              src={`${process.env.PUBLIC_URL}/logo.png`}
              alt="CodeHer logo"
              className="h-10 w-auto max-w-[220px] object-contain sm:h-12"
            />
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#212121]/75 transition hover:text-[#f97eb9] dark:text-[#f5efe9]/85 dark:hover:text-[#f97eb9]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-[#212121]/10 bg-white text-[#212121] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-[#1f2937] dark:text-[#f5efe9]"
            >
              <span className="absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-in-out group-hover:scale-110">
                {theme === 'dark' ? <FaSun className="h-5 w-5" /> : <FaMoon className="h-5 w-5" />}
              </span>
            </button>

            <a
              href="#connect"
              className="inline-flex items-center justify-center rounded-full bg-[#f97eb9] px-5 py-2.5 text-sm font-semibold text-[#fff] shadow-lg shadow-[#f97eb9]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f56cab] hover:shadow-xl hover:shadow-[#f97eb9]/40"
            >
              Connect
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#212121]/10 bg-white text-[#212121] dark:border-white/10 dark:bg-[#1f2937] dark:text-[#f5efe9]"
            >
              {theme === 'dark' ? <FaSun className="h-5 w-5" /> : <FaMoon className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#212121]/10 bg-white text-[#212121] dark:border-white/10 dark:bg-[#1f2937] dark:text-[#f5efe9]"
            >
              {isMenuOpen ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="border-t border-[#212121]/10 bg-white/85 pb-4 pt-3 animate-[fadeInDown_0.25s_ease-out] backdrop-blur-xl dark:border-white/10 dark:bg-[#111827]/80 md:hidden">
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-xl px-3 py-2 text-base font-medium text-[#212121] transition hover:bg-[#f97eb9]/10 hover:text-[#f97eb9] dark:text-[#f5efe9] dark:hover:bg-white/5 dark:hover:text-[#f97eb9]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="#connect"
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#f97eb9] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#f97eb9]/25 transition hover:bg-[#f56cab]"
              onClick={() => setIsMenuOpen(false)}
            >
              Connect
            </a>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
