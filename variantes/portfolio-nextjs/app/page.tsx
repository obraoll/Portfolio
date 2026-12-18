'use client'

import { useEffect } from 'react'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import ProjectsSection from '@/components/ProjectsSection'
import SkillsSection from '@/components/SkillsSection'
import TimelineSection from '@/components/TimelineSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import ThreeBackground from '@/components/ThreeBackground'

export default function Home() {
  useEffect(() => {
    // Initialisation AOS si disponible
    if (typeof window !== 'undefined') {
      import('aos').then((AOS) => {
        AOS.init({
          duration: 800,
          easing: 'ease-out-cubic',
          once: true,
          offset: 100,
        })
      })
    }
  }, [])

  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      
      <div className="relative">
        <ThreeBackground />
        <HeroSection />
      </div>
      
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <TimelineSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
