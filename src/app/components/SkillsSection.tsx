'use client';

import { useEffect, useRef } from 'react';

const skillGroups = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'Next.js', level: 92 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'TypeScript', level: 82 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Express.js', level: 88 },
      { name: 'MongoDB', level: 85 },
      { name: 'REST APIs', level: 93 },
    ],
  },
  {
    category: 'Platform & Cloud',
    skills: [
      { name: 'Shopify', level: 88 },
      { name: 'AWS', level: 78 },
      { name: 'Payment Gateway', level: 85 },
      { name: 'Performance Opt.', level: 87 },
    ],
  },
];

const allSkills = [
  'React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB',
  'Shopify', 'AWS', 'Tailwind CSS', 'TypeScript', 'JavaScript',
  'REST API', 'Payment Gateway', 'Performance Opt.', 'UI/UX Design',
  'Git', 'Redis', 'GraphQL', 'Vercel', 'Figma', 'Bootstrap', 'GSAP'
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);
  const barsAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll('.reveal');
    reveals?.forEach((el) => observer.observe(el));

    // Animate skill bars
    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !barsAnimated.current) {
            barsAnimated.current = true;
            const bars = entry.target.querySelectorAll('[data-level]');
            bars.forEach((bar, i) => {
              const level = bar.getAttribute('data-level');
              setTimeout(() => {
                (bar as HTMLElement).style.width = `${level}%`;
              }, i * 80);
            });
          }
        });
      },
      { threshold: 0.3 }
    );
    if (barsRef.current) barObserver.observe(barsRef.current);

    return () => {
      observer.disconnect();
      barObserver.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[500px] h-[500px] blob-deep opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div className="reveal flex items-center gap-3 mb-6">
          <span className="font-mono-label text-primary">04 / Skills</span>
          <div className="h-px flex-1 max-w-[60px] bg-primary/30" />
        </div>

        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="text-section-title text-gradient-subtle">
            Tech <span className="text-gradient-cyan">Arsenal</span>
          </h2>
          <p className="text-muted-foreground max-w-sm text-sm md:text-base leading-relaxed">
            Battle-tested tools and technologies I use to ship production-grade products.
          </p>
        </div>

        {/* Skill bars */}
        <div ref={barsRef} className="reveal grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          {skillGroups.map((group) => (
            <div key={group.category} className="glass-card rounded-2xl p-6">
              <h3 className="font-mono-label text-primary mb-6">{group.category}</h3>
              <div className="space-y-5">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">{skill.name}</span>
                      <span className="font-mono-label text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        data-level={skill.level}
                        className="h-full rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: '0%',
                          background: 'linear-gradient(to right, #0891B2, #06B6D4, #22D3EE)',
                          boxShadow: '0 0 8px rgba(6, 182, 212, 0.5)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Skill pills cloud */}
        <div className="reveal">
          <p className="font-mono-label text-muted-foreground mb-6 text-center">All Technologies</p>
          <div className="flex flex-wrap gap-3 justify-center max-w-4xl mx-auto">
            {allSkills.map((skill, index) => (
              <span
                key={skill}
                className="skill-pill"
                style={{ transitionDelay: `${index * 30}ms` }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}