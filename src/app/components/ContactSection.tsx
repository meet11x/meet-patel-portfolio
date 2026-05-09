'use client';

import React, { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState({ name: '', email: '', project: '', botField: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Prevent bots from submitting
    if (formState.botField) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      setFormState({ name: '', email: '', project: '', botField: '' });
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading('Sending your message...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      toast.success('Message sent! I will get back to you soon.', { id: toastId });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      setFormState({ name: '', email: '', project: '', botField: '' });
    } catch (error: any) {
      console.error('Submit error:', error);
      toast.error(error.message || 'Failed to send message', { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[800px] h-[300px] blob-primary opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div className="reveal flex items-center gap-3 mb-6">
          <span className="font-mono-label text-primary">06 / Contact</span>
          <div className="h-px flex-1 max-w-[60px] bg-primary/30" />
        </div>

        <div className="reveal mb-14 text-center max-w-2xl mx-auto">
          <h2 className="text-section-title text-gradient-subtle mb-4">
            Let&apos;s Build
            <br />
            <span className="text-gradient-cyan">Something</span> Together
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Have a project in mind? I&apos;d love to hear about it. Send me a message and I&apos;ll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Form - 3 cols */}
          <div className="lg:col-span-3 reveal">
            <div className="glass-card rounded-2xl p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center text-primary">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Message Sent!</h3>
                  <p className="text-muted-foreground text-sm">I&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Honeypot Field */}
                  <input
                    type="text"
                    name="botField"
                    value={formState.botField}
                    onChange={handleChange}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-mono-label text-muted-foreground mb-2 block">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        required
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="font-mono-label text-muted-foreground mb-2 block">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        required
                        className="form-input"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-mono-label text-muted-foreground mb-2 block">Project Details</label>
                    <textarea
                      name="project"
                      value={formState.project}
                      onChange={handleChange}
                      placeholder="Tell me about your project — what you need, your timeline, and budget..."
                      required
                      rows={5}
                      className="form-input resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="
    relative w-full overflow-hidden
    rounded-2xl
    bg-gradient-to-r from-cyan-500 to-cyan-600
    px-6 py-4
    font-semibold text-white
    transition-all duration-300
    hover:scale-[1.02]
    hover:shadow-[0_10px_35px_rgba(6,182,212,0.35)]
    active:scale-[0.98]
    disabled:opacity-70
    disabled:cursor-not-allowed
    disabled:hover:scale-100
    disabled:hover:shadow-none
    flex items-center justify-center gap-3
  "
                  >
                    {/* Glow */}
                    <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />

                    {/* Loading Spinner */}
                    {isSubmitting && (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    )}

                    {/* Text */}
                    <span className="relative z-10">
                      {isSubmitting ? 'Sending Message...' : 'Send Message'}
                    </span>

                    {/* Icon */}
                    {!isSubmitting && (
                      <svg
                        className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="22" x2="11" y1="2" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Info - 2 cols */}
          <div className="lg:col-span-2 reveal reveal-delay-2 space-y-6 flex flex-col justify-between h-full">
            {/* Contact info */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground mb-6">Get in Touch</h3>

              <a
                href="mailto:meetp11705@gmail.com"
                className="flex items-center gap-4 glass-card rounded-xl p-4 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-mono-label text-muted-foreground">Email</p>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">meetp11705@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:9328936902"
                className="flex items-center gap-4 glass-card rounded-xl p-4 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9c1.91 3.26 4.65 6 7.91 7.91l1.36-1.36a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 24 17z" />
                  </svg>
                </div>
                <div>
                  <p className="font-mono-label text-muted-foreground">Phone / WhatsApp</p>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">+91 9328936902</p>
                </div>
              </a>
            </div>

            {/* Availability card */}
            <div className="glass-card-strong rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                <span className="font-mono-label text-primary">Currently Available</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Open to new freelance projects. Typical response time under 24 hours.
              </p>
              <div className="flex flex-wrap gap-2">
                {['MERN Stack', 'Shopify', 'Next.js', 'AWS'].map((tag) => (
                  <span key={tag} className="skill-pill text-xs">{tag}</span>
                ))}
              </div>
            </div>

            {/* Stat card */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: '< 24h', label: 'Response Time' },
                { value: '100%', label: 'On-time Delivery' },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                  <div className="text-xl font-bold text-gradient-cyan">{stat.value}</div>
                  <div className="font-mono-label text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}