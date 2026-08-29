import { useEffect, useRef, useState } from 'react';
import TeamCard from './TeamCard';

const teamMembers = [
  {
    name: 'Aisha Rahman',
    role: 'Founder & CEO',
    image: `${process.env.PUBLIC_URL}/images/girl1.jpg`,
    bio: 'A product-minded technologist creating spaces where women can learn, lead, and build with confidence.',
    socialLinks: {
      linkedin: '#',
      twitter: '#',
      github: '#',
    },
  },
  {
    name: 'Maya Hassan',
    role: 'Community Director',
    image: `${process.env.PUBLIC_URL}/images/girl2.jpg`,
    bio: 'Bringing people together through mentorship, events, and peer support for growth across tech careers.',
    socialLinks: {
      linkedin: '#',
      twitter: '#',
      github: '#',
    },
  },
  {
    name: 'Nora Ibrahim',
    role: 'Lead Software Engineer',
    image: `${process.env.PUBLIC_URL}/images/girl3.jpg`,
    bio: 'Designing scalable digital experiences and helping women transform ideas into impactful products.',
    socialLinks: {
      linkedin: '#',
      twitter: '#',
      github: '#',
    },
  },
];

function Team() {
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
      id="meet-the-team"
      className={`mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      } transition-all duration-700`}
    >
      <div className="mb-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#212121]/60 dark:text-[#f5efe9]/70">
          Our people
        </p>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-[#212121] dark:text-[#f5efe9] sm:text-4xl">
          Meet the Team
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#212121]/70 dark:text-[#f5efe9]/75">
          The people driving CodeHer&apos;s mission forward through technology, mentorship, and community-led growth.
        </p>
      </div>

      <div className="mx-auto max-w-5xl">
        <div className="grid justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className={isVisible ? 'w-full max-w-[320px] animate-[fadeInUp_0.6s_ease-out_forwards]' : 'w-full max-w-[320px] opacity-0'}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <TeamCard member={member} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
