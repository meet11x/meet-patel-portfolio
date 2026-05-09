'use client';

import AppImage from '@/components/ui/AppImage';
import { useEffect, useRef } from 'react';

const floatingCards = [
  {
    id: 'mern',
    label: 'MERN Stack',
    sublabel: 'Full Stack',
    icon:
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>,

    className: 'float-1 top-[22%] right-[8%] md:right-[12%]'
  },
  {
    id: 'shopify',
    label: 'Shopify Dev',
    sublabel: 'E-Commerce',
    icon:
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" x2="21" y1="6" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
      </svg>,

    className: 'float-2 bottom-[28%] right-[6%] md:right-[10%]'
  },
  {
    id: 'aws',
    label: 'Cloud',
    sublabel: 'Deployment',
    icon:
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>,

    className: 'float-3 top-[38%] left-[4%] md:left-[6%]'
  },
  {
    id: 'uiux',
    label: 'Animations & Designs',
    sublabel: 'Interface',
    icon:
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />
      </svg>,

    className: 'float-4 bottom-[20%] left-[5%] md:left-[8%]'
  }];


export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reveals = sectionRef.current?.querySelectorAll('.hero-reveal');
    reveals?.forEach((el, i) => {
      setTimeout(() => {
        (el as HTMLElement).style.opacity = '1';
        (el as HTMLElement).style.transform = 'translateY(0)';
        (el as HTMLElement).style.filter = 'blur(0)';
      }, 100 + i * 150);
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay"
      style={{ paddingTop: '100px', paddingBottom: '60px' }}>

      {/* Background layers */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Atmospheric blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] blob-primary opacity-60 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[300px] blob-accent opacity-40 pointer-events-none" />
      <div className="absolute top-3/4 left-1/4 w-[300px] h-[300px] blob-deep opacity-30 pointer-events-none" />

      {/* Scan line */}
      <div className="scan-line pointer-events-none" />

      {/* Floating glassmorphism cards */}
      {floatingCards.map((card) =>
        <div
          key={card.id}
          className={`absolute glass-card-strong rounded-2xl px-4 py-3 flex items-center gap-3 z-20 hidden lg:flex ${card.className}`}>

          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            {card.icon}
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground leading-tight">{card.label}</p>
            <p className="font-mono-label text-muted-foreground">{card.sublabel}</p>
          </div>
          <div className="absolute top-1 right-2 w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        </div>
      )}

      {/* Hero image background (cinematic) */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_11bc57644-1772175190337.png"
          alt="Dark coding workspace with glowing monitors showing JavaScript code, deep shadows, blue-tinted atmospheric lighting, moody developer environment"
          fill
          priority
          className="object-cover opacity-20"
          sizes="100vw" />

        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Label */}
        <div
          className="hero-reveal inline-flex items-center gap-2 glass-card rounded-full px-4 py-2 mb-8"
          style={{ opacity: 0, transform: 'translateY(28px)', filter: 'blur(6px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)' }}>

          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-mono-label text-primary">Available for Freelance Projects</span>
        </div>

        {/* H1 */}
        <h1
          className="hero-reveal text-hero text-gradient-subtle mb-6"
          style={{ opacity: 0, transform: 'translateY(28px)', filter: 'blur(6px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)' }}>

          Building Fast, Scalable
          <br />
          <span className="text-gradient-cyan text-glow-cyan">&amp; Beautiful</span>
          <br />
          Web Experiences
        </h1>

        {/* Subheading */}
        <p
          className="hero-reveal text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ opacity: 0, transform: 'translateY(28px)', filter: 'blur(6px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)' }}>

          Hi, I&apos;m <span className="text-foreground font-semibold">Meet Patel</span> — a freelance Full Stack Developer
          crafting high-performance MERN applications, Shopify stores, and scalable cloud solutions.
        </p>

        {/* CTAs */}
        <div
          className="hero-reveal flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          style={{ opacity: 0, transform: 'translateY(28px)', filter: 'blur(6px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)' }}>

          <a href="#contact" className="btn-primary">
            <span>Hire Me</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
          <a href="#projects" className="btn-ghost">
            <span>View Projects</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </a>
        </div>

        {/* Quick stats */}
        <div
          className="hero-reveal flex flex-wrap gap-8 justify-center"
          style={{ opacity: 0, transform: 'translateY(28px)', filter: 'blur(6px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)' }}>

          {[
            { value: '4+', label: 'Projects Shipped' },
            { value: '15+', label: 'Technologies' },
            { value: '100%', label: 'Client Satisfaction' },
            { value: '1.5+', label: 'Years Experience' }].
            map((stat) =>
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-gradient-cyan">{stat.value}</div>
                <div className="font-mono-label text-muted-foreground mt-0.5">{stat.label}</div>
              </div>
            )}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="font-mono-label text-muted-foreground">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-muted-foreground/30 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-primary animate-bounce" />
        </div>
      </div>
    </section>);

}