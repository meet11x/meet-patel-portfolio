'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const testimonials = [
{
  id: 1,
  quote: 'Meet delivered our B2B travel portal on time and exceeded every expectation. The performance is outstanding — page loads under 1.5 seconds even with 10,000+ listings.',
  name: 'Khalid Al-Rashidi',
  title: 'CEO, DAHR Travel Group',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1400ea471-1763294366361.png",
  avatarAlt: 'Middle Eastern male executive in professional attire, confident expression, clean background',
  rating: 5,
  project: 'DAHR B2B Portal'
},
{
  id: 2,
  quote: 'The Shopify store Meet built for us converted 3x better than our previous platform. His attention to UI/UX detail is exceptional — every interaction feels polished.',
  name: 'James Whitfield',
  title: 'Director, Triple Solar UK',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_12ab6f659-1772271111186.png",
  avatarAlt: 'British male professional in his 40s, friendly smile, office environment, natural lighting',
  rating: 5,
  project: 'Triple Solar Website'
},
{
  id: 3,
  quote: 'Working with Meet was seamless. He understood our technical requirements immediately, communicated proactively, and the final product is exactly what we envisioned.',
  name: 'Priya Sharma',
  title: 'Product Manager, Huptech Web',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_14b3a32aa-1772054739413.png",
  avatarAlt: 'Indian female professional in her 30s, warm smile, modern office setting, professional attire',
  rating: 5,
  project: 'Huptech Web Platform'
}];


export default function TestimonialsSection() {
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
      { threshold: 0.1 }
    );
    const reveals = sectionRef?.current?.querySelectorAll('.reveal');
    reveals?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-secondary/30" />
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute right-0 top-0 w-[400px] h-[400px] blob-primary opacity-15 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div className="reveal flex items-center gap-3 mb-6">
          <span className="font-mono-label text-primary">05 / Testimonials</span>
          <div className="h-px flex-1 max-w-[60px] bg-primary/30" />
        </div>

        <div className="reveal mb-14">
          <h2 className="text-section-title text-gradient-subtle">
            Client <span className="text-gradient-cyan">Stories</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials?.map((t, index) =>
          <div
            key={t?.id}
            className={`reveal testimonial-card`}
            style={{ transitionDelay: `${index * 120}ms` }}>
            
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t?.rating })?.map((_, i) =>
              <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#06B6D4" stroke="none">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
              )}
              </div>

              {/* Quote */}
              <blockquote className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                &ldquo;{t?.quote}&rdquo;
              </blockquote>

              {/* Project tag */}
              <div className="inline-flex items-center gap-1.5 glass-card rounded-full px-3 py-1 mb-5">
                <span className="w-1 h-1 rounded-full bg-primary" />
                <span className="font-mono-label text-primary/70">{t?.project}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-primary/10">
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-primary/20">
                  <AppImage
                  src={t?.avatar}
                  alt={t?.avatarAlt}
                  width={40}
                  height={40}
                  className="object-cover w-full h-full" />
                
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t?.name}</p>
                  <p className="text-xs text-muted-foreground">{t?.title}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}