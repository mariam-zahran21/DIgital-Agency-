import { useEffect, useRef, useState } from 'react';
import WorkCard from './WorkCard';

const impactItems = [
  {
    title: 'Her Coding Bootcamp',
    category: 'Workshops',
    description: 'A beginner-friendly tech bootcamp equipping women with practical programming skills and confidence in digital careers.',
    image: `${process.env.PUBLIC_URL}/latestwork/work1.PNG`,
    date: '2026',
    link: '#',
  },
  {
    title: 'Women in AI Sprint',
    category: 'Hackathons',
    description: 'A rapid innovation sprint where women-led teams built AI-powered solutions for community challenges and social impact.',
    image: `${process.env.PUBLIC_URL}/latestwork/work2.PNG`,
    date: '2026',
    link: '#',
  },
  {
    title: 'CodeHer Launchpad',
    category: 'Projects',
    description: 'A support program pairing emerging founders and developers to turn ideas into sustainable, women-led products.',
    image: `${process.env.PUBLIC_URL}/latestwork/work3.PNG`,
    date: '2025',
    link: '#',
  },
];

function LatestWork() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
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
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="latest-work"
      className={`mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      } transition-all duration-700`}
    >
      <div className="mb-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#212121]/60 dark:text-[#f5efe9]/70">
          Latest work
        </p>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-[#212121] dark:text-[#f5efe9] sm:text-4xl">
          Our Impact
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#212121]/70 dark:text-[#f5efe9]/75">
          See what our community has been building through workshops, hackathons, projects, and women-led initiatives.
        </p>
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {impactItems.map((item, index) => (
            <div
              key={`${item.title}-${item.date}`}
              className={isVisible ? 'animate-[fadeInUp_0.6s_ease-out_forwards]' : 'opacity-0'}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <WorkCard item={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LatestWork;
