import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import AboutSection from '@/app/components/AboutSection';
import ProjectsSection from '@/app/components/ProjectsSection';
import ServicesSection from '@/app/components/ServicesSection';
import SkillsSection from '@/app/components/SkillsSection';
import PricingSection from '@/app/components/PricingSection';
import ContactSection from '@/app/components/ContactSection';
import CursorEffect from '@/app/components/CursorEffect';

export default function HomePage() {
  return (
    <main className="relative bg-background overflow-x-hidden">
      <CursorEffect />
      <Header />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ServicesSection />
      <SkillsSection />
      <PricingSection />
      <ContactSection />
      <Footer />
    </main>
  );
}