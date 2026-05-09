'use client';

import { useEffect, useRef } from 'react';

const services = [
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    description: 'End-to-end MERN stack applications with React / Next frontends, Node.js/Express APIs, and MongoDB databases. Built for scale and performance.',
    codeLabel: '// MERN · REST API · GraphQL',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: 'shopify',
    title: 'Shopify Development',
    description: 'Custom Shopify themes, app integrations, and store optimization. From Liquid templating to headless Shopify with Next.js.',
    codeLabel: '// App · Shopify API · Headless',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" x2="21" y1="6" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    id: 'ecommerce',
    title: 'Ecommerce Solutions',
    description: 'High-converting ecommerce platforms with payment gateways, inventory management, order tracking, and optimized checkout flows.',
    codeLabel: '// Stripe · Razorpay · PayPal',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
      </svg>
    ),
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    description: 'Modern, conversion-focused interfaces with Tailwind CSS, Framer Motion animations, and pixel-perfect responsive design.',
    codeLabel: '// Tailwind · Bootstrap · GSAP',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    id: 'optimization',
    title: 'Performance Optimization',
    description: 'Core Web Vitals improvement, lazy loading, code splitting, CDN setup, and Lighthouse score optimization for blazing-fast load times.',
    codeLabel: '// Lighthouse · Core Web Vitals',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    id: 'aws',
    title: 'Deployment',
    description: 'Production deployments on AWS EC2, S3, CloudFront, and Route 53. CI/CD pipelines, SSL setup, and 99.9% uptime architecture.',
    codeLabel: '// EC2 · S3 · CloudFront · Vercel · Digital Ocean',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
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
    <section ref={sectionRef} id="services" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-secondary/20" />
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute right-1/4 bottom-1/4 w-[400px] h-[300px] blob-accent opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div className="reveal flex items-center gap-3 mb-6">
          <span className="font-mono-label text-primary">03 / Services</span>
          <div className="h-px flex-1 max-w-[60px] bg-primary/30" />
        </div>

        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2 className="text-section-title text-gradient-subtle">
            What I <span className="text-gradient-cyan">Build</span>
          </h2>
          <p className="text-muted-foreground max-w-sm leading-relaxed text-sm md:text-base">
            Full-spectrum web development services from design to deployment.
          </p>
        </div>

        {/* BENTO GRID AUDIT:
          Array has 6 cards: [Full Stack, Shopify, Ecommerce, UI/UX, Optimization, AWS]
          Row 1 (grid-cols-3): [col-1: Full Stack cs-1] [col-2: Shopify cs-1] [col-3: Ecommerce cs-1]
          Row 2 (grid-cols-3): [col-1: UI/UX cs-1] [col-2: Optimization cs-1] [col-3: AWS cs-1]
          Placed 6/6 cards ✓
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services?.map((service, index) => (
            <div
              key={service?.id}
              className={`reveal service-card group`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="service-icon text-muted-foreground mb-5 transition-all duration-300">
                {service?.icon}
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {service?.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {service?.description}
              </p>
              <span className="font-mono-label text-primary/60 group-hover:text-primary transition-colors duration-300">
                {service?.codeLabel}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="reveal mt-16 text-center">
          <div className="glass-card-strong inline-flex flex-col sm:flex-row items-center gap-6 rounded-2xl px-8 py-6">
            <div className="text-left">
              <p className="font-semibold text-foreground">Ready to build something great?</p>
              <p className="text-sm text-muted-foreground">Let&apos;s discuss your project requirements.</p>
            </div>
            <a href="#contact" className="btn-primary whitespace-nowrap">
              <span>Get in Touch</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}