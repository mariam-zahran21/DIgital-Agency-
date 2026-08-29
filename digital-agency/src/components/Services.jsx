import { useEffect, useRef, useState } from 'react';
import {
  FaBriefcase,
  FaCode,
  FaLaptopCode,
  FaPeopleGroup,
  FaRocket,
  FaUserTie,
} from 'react-icons/fa6';
import ServiceCard from './ServiceCard';

const services = [
  {
    title: 'Coding & Technology',
    description: 'Hands-on learning and real-world coding experiences that help women build confidence in software, product, and digital innovation.',
    icon: FaCode,
  },
  {
    title: 'Entrepreneurship',
    description: 'Support for founders and aspiring entrepreneurs to validate ideas, build MVPs, and grow meaningful ventures with direction.',
    icon: FaRocket,
  },
  {
    title: 'Workshops',
    description: 'Practical workshops covering design, leadership, AI, and technical skills tailored for growth at every stage of the journey.',
    icon: FaLaptopCode,
  },
  {
    title: 'Mentorship',
    description: '1:1 and group guidance from experienced professionals who help members navigate careers, projects, and leadership opportunities.',
    icon: FaUserTie,
  },
  {
    title: 'Career Development',
    description: 'Career strategy, portfolio support, and networking pathways that help women move confidently into tech and entrepreneurial roles.',
    icon: FaBriefcase,
  },
  {
    title: 'Community',
    description: 'A supportive network of peers, professionals, and allies creating space for collaboration, visibility, and belonging.',
    icon: FaPeopleGroup,
  },
];

function Services() {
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
      id="services"
      className={`mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      } transition-all duration-700`}
    >
      <div className="mb-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#212121]/60 dark:text-[#f5efe9]/70">
          What we offer
        </p>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-[#212121] dark:text-[#f5efe9] sm:text-4xl">
          Programs designed to help you grow, build, and lead.
        </h2>
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={isVisible ? 'animate-[fadeInUp_0.6s_ease-out_forwards]' : 'opacity-0'}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <ServiceCard service={service} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
