'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const stats = [
{ value: '4+', label: 'Projects Completed', desc: 'Across MERN, Shopify & AWS' },
{ value: '1.5+', label: 'Years Experience', desc: 'Building production apps' },
{ value: '100%', label: 'Client Satisfaction', desc: 'On-time, on-budget delivery' }];


export default function AboutSection() {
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
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' }
    );
    const reveals = sectionRef?.current?.querySelectorAll('.reveal');
    reveals?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] blob-primary opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <div className="reveal flex items-center gap-3 mb-6">
          <span className="font-mono-label text-primary">01 / About</span>
          <div className="h-px flex-1 max-w-[60px] bg-primary/30" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image + floating card */}
          <div className="reveal relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-md">
              <AppImage
                src="/assets/images/97463-1778311823237.jpg"
                alt="Meet Patel - Full Stack Web Developer"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />

              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 glass-card rounded-2xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Meet Patel</p>
                  <p className="font-mono-label text-primary">Full Stack Developer</p>
                </div>
              </div>
            </div>

            {/* Decorative border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full max-w-md rounded-2xl border border-primary/15 -z-10" />
          </div>

          {/* Right: Content */}
          <div className="space-y-8">
            <div>
              <h2 className="reveal text-section-title text-gradient-subtle mb-5">
                Crafting Digital
                <br />
                <span className="text-gradient-cyan">Experiences</span> That Convert
              </h2>
              <div className="reveal reveal-delay-1 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I&apos;m Meet Patel, a freelance Full Stack Developer based in India with a passion for building
                  high-performance web applications. I specialize in the <span className="text-foreground font-medium">MERN Stack</span> (MongoDB,
                  Express, React, Node.js) and <span className="text-foreground font-medium">Shopify development</span>.
                </p>
                <p>
                  From custom ecommerce platforms to complex B2B portals, I&apos;ve delivered production-ready
                  solutions for clients across travel, solar energy, and technology sectors. My focus is always
                  on <span className="text-foreground font-medium">performance, scalability, and modern UI/UX</span>.
                </p>
                <p>
                  I also handle <span className="text-foreground font-medium">AWS deployment</span>, payment gateway integration,
                  and performance optimization — giving clients a complete end-to-end solution.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="reveal reveal-delay-2 grid grid-cols-2 gap-5">
              {stats?.map((stat) =>
              <div key={stat?.label} className="stat-block">
                  <div className="text-3xl font-bold text-gradient-cyan mb-1">{stat?.value}</div>
                  <div className="text-sm font-semibold text-foreground mb-0.5">{stat?.label}</div>
                  <div className="text-xs text-muted-foreground">{stat?.desc}</div>
                </div>
              )}
            </div>

            {/* CTA */}
            <div className="reveal reveal-delay-3 flex gap-4 flex-wrap">
              <a href="#contact" className="btn-primary">
                <span>Start a Project</span>
              </a>
              <a href="#projects" className="btn-ghost">
                <span>See My Work</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>);

}