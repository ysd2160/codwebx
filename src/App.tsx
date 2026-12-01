import React, { useState } from 'react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { IntroSection } from './components/IntroSection'
import { ServicesSection } from './components/ServicesSection'
import { PortfolioSection } from './components/PortfolioSection'
import { DemosSection } from './components/DemosSection'
import { PricingSection } from './components/PricingSection'
import { BenefitsSection } from './components/BenefitsSection'
import { TechStackSection } from './components/TechStackSection'
import { ProcessSection } from './components/ProcessSection'
import { AboutSection } from './components/AboutSection'
import { EngagementSection } from './components/EngagementSection'
import { FAQSection } from './components/FAQSection'
import { ContactSection } from './components/ContactSection'
import { FinalCTAStrip } from './components/FinalCTAStrip'
import { Footer } from './components/Footer'

export default function App(): React.JSX.Element {
  const [selectedService, setSelectedService] = useState<string | undefined>()
  const [selectedModel, setSelectedModel] = useState<string | undefined>()
  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName)
  }

  const handleSelectModel = (modelTitle: string) => {
    setSelectedModel(modelTitle)
  }

  const handleScrollToContact = (context?: string) => {
    if (context) {
      setSelectedModel(context)
    }
    const contactEl = document.querySelector('#contact')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleScrollToWork = () => {
    const workEl = document.querySelector('#work')
    if (workEl) {
      workEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-[hsl(0_0%_7%)] text-white selection:bg-[hsl(119_99%_46%)] selection:text-black font-sora">
      <a href="#main" className="skip-link">Skip to main content</a>
      {/* Floating Pill-shaped Navigation */}
      <Navbar onOpenContact={() => handleScrollToContact()} />

      {/* Main Content Sections */}
      <main id="main">
        {/* Hero */}
        <HeroSection
          onExploreWork={handleScrollToWork}
          onStartProject={() => handleScrollToContact()}
        />

        {/* Introductory Philosophy Statement */}
        <IntroSection />

        {/* Services: What We Build */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* Featured Work & Selected Projects */}
        <PortfolioSection onStartProject={handleScrollToContact} />

        {/* Live demos (managed from /admin) */}
        <DemosSection />

        {/* Why CodWebX / 4 Principles */}
        <BenefitsSection />

        {/* Technology Stack */}
        <TechStackSection />

        {/* 5-Stage Delivery Process */}
        <ProcessSection />

        {/* About Us / Ahmedabad Studio Ethos */}
        <AboutSection />

        {/* Engagement Models */}
        <EngagementSection onSelectModel={handleSelectModel} />

        {/* Pricing: shows "Talk to team" until prices are switched on in /admin */}
        <PricingSection />

        {/* Frequently Asked Questions */}
        <FAQSection />

        {/* Project Enquiry & Contact Section */}
        <ContactSection
          initialService={selectedService}
          initialModel={selectedModel}
        />

        {/* Final Typographic Statement */}
        <FinalCTAStrip onStartConversation={() => handleScrollToContact()} />
      </main>

      {/* Global Editorial Footer */}
      <Footer
        onSelectService={handleSelectService}
      />

    </div>
  )
}
