'use client';

import React, { useEffect, useRef } from 'react';

export default function PricingSection() {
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
    <section ref={sectionRef} id="pricing" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blob-primary opacity-10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <div className="reveal flex items-center gap-3 mb-6">
          <span className="font-mono-label text-primary">05 / Pricing</span>
          <div className="h-px flex-1 max-w-[60px] bg-primary/30" />
        </div>

        <div className="reveal text-center mb-14">
          <h2 className="text-section-title text-gradient-subtle mb-4">
            Simple &amp; <span className="text-gradient-cyan">Transparent</span> Pricing
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Flexible hourly rates tailored to your project needs. No hidden fees — just quality work delivered on time.
          </p>
        </div>

        <div className="reveal reveal-delay-1 flex justify-center">
          <div className="glass-card rounded-3xl p-10 max-w-md w-full border border-primary/30 relative overflow-hidden">
            {/* Glow accent */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 text-center">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono-label text-primary text-xs">Hourly Rate</span>
              </div>

              <div className="flex items-end justify-center gap-1 mb-2">
                <span className="text-5xl font-bold text-gradient-cyan">$5</span>
                <span className="text-muted-foreground text-lg mb-2">/ hour</span>
              </div>

              <p className="text-sm text-muted-foreground mb-8">
                Rate is <span className="text-foreground font-semibold">negotiable</span> based on project scope &amp; duration
              </p>

              <ul className="space-y-3 text-left mb-8">
                {[
                  'Full Stack MERN Development',
                  'Shopify Store Development',
                  'AWS Deployment & DevOps',
                  'UI/UX Design & Optimization',
                  'Payment Gateway Integration',
                  'Ongoing Support & Maintenance',
                ]?.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <a href="#contact" className="btn-primary w-full justify-center">
                <span>Get a Custom Quote</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
