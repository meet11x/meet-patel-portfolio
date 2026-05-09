'use client';

import AppImage from '@/components/ui/AppImage';
import { useEffect, useRef } from 'react';

const projects = [
  {
    id: 'dahr-b2b',
    title: 'DAHR B2B Portal',
    description: 'Enterprise-grade B2B travel portal with complex booking management, multi-tier pricing, and real-time inventory for travel agents across the Middle East.',
    image: "https://images.unsplash.com/photo-1690169309476-19b13633141b",
    imageAlt: 'Aerial view of airplane over clouds at sunset, warm golden light, expansive sky, travel and aviation theme',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express', 'AWS', , 'Stripe'],
    url: 'http://dahrb2b.com/',
    category: 'B2B Platform',
    accent: '#06B6D4'
  },
  {
    id: 'dahr-b2c',
    title: 'DAHR Tours B2C',
    description: 'Consumer-facing travel booking platform with seamless UX, dynamic tour packages, payment gateway integration, and multi-language support.',
    image: "https://images.unsplash.com/photo-1580056603251-8a55b0600dce",
    imageAlt: 'Scenic mountain landscape with winding road at dusk, vibrant colors, travel destination photography, inspiring adventure',
    tags: ['Next.js', 'React', 'MongoDB', 'Payment Gateway', 'UI/UX'],
    url: 'https://b2c.dahrtours.com/',
    category: 'E-Commerce',
    accent: '#0891B2'
  },
  {
    id: 'triple-solar',
    title: 'Triple Solar UK',
    description: 'Modern UK-based solar energy company website with product showcases, lead generation forms, and performance-optimized architecture for maximum conversions.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_16ec99385-1765094977715.png",
    imageAlt: 'Solar panels on rooftop with bright sunny sky, clean energy technology, blue sky with white clouds, sustainable technology',
    tags: ['React.js', 'Tailwind CSS', 'SEO', 'Performance', 'AWS', 'Paypal', 'Stripe'],
    url: 'https://www.triplesolar.co.uk/',
    category: 'Corporate',
    accent: '#22D3EE'
  },
  {
    id: 'huptech',
    title: 'Huptech Web',
    description: 'Full-featured technology company website with service showcases, portfolio sections, and an optimized lead funnel built for high conversion rates.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1047e0a3c-1775069936279.png",
    imageAlt: 'Close-up of multiple screens showing data dashboards and analytics, modern office environment, technology and data visualization',
    tags: ['Next.js', 'Sanity', 'UI/UX', 'GSAP'],
    url: 'https://www.huptechweb.com/',
    category: 'Tech Agency',
    accent: '#67E8F9'
  }];


export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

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
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );
    const reveals = sectionRef?.current?.querySelectorAll('.reveal');
    reveals?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute left-0 top-1/3 w-[500px] h-[400px] blob-primary opacity-15 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="reveal flex items-center gap-3 mb-6">
          <span className="font-mono-label text-primary">02 / Projects</span>
          <div className="h-px flex-1 max-w-[60px] bg-primary/30" />
        </div>

        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="text-section-title text-gradient-subtle">
            Featured <span className="text-gradient-cyan">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-sm leading-relaxed text-sm md:text-base">
            Production-ready applications built for real clients — live and generating results.
          </p>
        </div>

        {/* BENTO GRID AUDIT:
           Array has 4 cards: [DAHR B2B, DAHR Tours B2C, Triple Solar, Huptech Web]
           Row 1 (grid-cols-2): [col-1: DAHR B2B cs-1 rs-1] [col-2: DAHR Tours cs-1 rs-1]
           Row 2 (grid-cols-2): [col-1: Triple Solar cs-1 rs-1] [col-2: Huptech Web cs-1 rs-1]
           Placed 4/4 cards ✓
          */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects?.map((project, index) =>
            <div
              key={project?.id}
              className={`reveal project-card group ${index % 2 === 1 ? `reveal-delay-2` : 'reveal-delay-1'}`}>

              {/* Image */}
              <div className="relative h-56 overflow-hidden rounded-t-[calc(var(--radius)-1px)]">
                <AppImage
                  src={project?.image}
                  alt={project?.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw" />

                <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-card/20 to-transparent" />

                {/* Category badge */}
                <div className="absolute top-4 left-4 glass-card rounded-full px-3 py-1.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="font-mono-label text-primary">{project?.category}</span>
                </div>

                {/* Live link icon */}
                <a
                  href={project?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 w-9 h-9 glass-card rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
                  aria-label={`Visit ${project?.title}`}>

                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {project?.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {project?.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project?.tags?.map((tag) =>
                    <span key={tag} className="skill-pill text-xs">
                      {tag}
                    </span>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-primary/10">
                  <a
                    href={project?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors group/link">

                    <span>View Live Site</span>
                    <svg
                      width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                      className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1">

                      <path d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </a>
                  <span className="font-mono-label text-muted-foreground">{`0${index + 1}`}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}