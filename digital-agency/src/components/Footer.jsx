import { useEffect, useRef, useState } from 'react';
import { FaInstagram, FaLinkedinIn, FaTiktok, FaXTwitter, FaYoutube } from 'react-icons/fa6';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Latest Work', href: '#latest-work' },
  { label: 'Meet the Team', href: '#meet-the-team' },
  { label: 'Contact Us', href: '#contact' },
];
const usefulLinks = [
  { label: 'FAQ', href: '#faq' },
  { label: 'Blog', href: '#blog' },
  { label: 'Careers', href: '#careers' },
  { label: 'Privacy Policy', href: '#privacy-policy' },
  { label: 'Terms of Service', href: '#terms-of-service' },
];

const socialLinks = [
  { label: 'Instagram', href: '#instagram', icon: FaInstagram },
  { label: 'LinkedIn', href: '#linkedin', icon: FaLinkedinIn },
  { label: 'Twitter/X', href: '#twitter', icon: FaXTwitter },
  { label: 'YouTube', href: '#youtube', icon: FaYoutube },
  { label: 'TikTok', href: '#tiktok', icon: FaTiktok },
];

function Footer() {
  const footerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = footerRef.current;
    if (!node) return undefined;

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className={`mt-16 border-t border-[#212121]/10 bg-[#fff7f5] transition-all duration-700 dark:border-white/10 dark:bg-[#0f172a] ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.2fr]">
          <div>
            <a href="#home" className="flex items-center gap-3" aria-label="CodeHer home">
              <img src={`${process.env.PUBLIC_URL}/logo.png`} alt="CodeHer logo" className="h-10 w-auto object-contain sm:h-12" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#212121]/70 dark:text-[#f5efe9]/75">
              Empowering women in tech and entrepreneurship through community, mentorship, and opportunity.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#212121]/70 dark:text-[#f5efe9]/75">
              Quick links
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#212121]/75 dark:text-[#f5efe9]/80">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-[#f97eb9]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#212121]/70 dark:text-[#f5efe9]/75">
              More
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#212121]/75 dark:text-[#f5efe9]/80">
              {usefulLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-[#f97eb9]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#212121]/70 dark:text-[#f5efe9]/75">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#212121]/75 dark:text-[#f5efe9]/80">
              <li>
                <a href="mailto:hello@codeher.org" className="transition hover:text-[#f97eb9]">
                  hello@codeher.org
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="transition hover:text-[#f97eb9]">
                  +1 (234) 567-890
                </a>
              </li>
              <li>Ramallah, Palestine</li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => {
                const SocialIcon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#212121]/10 bg-white text-[#212121] transition duration-300 hover:-translate-y-0.5 hover:border-[#f97eb9]/40 hover:text-[#f97eb9] hover:shadow-lg hover:shadow-[#f97eb9]/15 dark:border-white/10 dark:bg-[#111827] dark:text-[#f5efe9] dark:hover:border-[#f97eb9]/50 dark:hover:text-[#f97eb9]"
                  >
                    <SocialIcon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#212121]/10 pt-6 text-center text-sm text-[#212121]/65 dark:border-white/10 dark:text-[#f5efe9]/70">
          © 2026 CodeHer. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
