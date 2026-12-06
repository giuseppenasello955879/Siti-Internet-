import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';
import { CoachSection } from './components/CoachSection';
import { StaffSection } from './components/StaffSection';
import { PartnerNutritionSection } from './components/PartnerNutritionSection';
import { TransformationsSection } from './components/TransformationsSection';
import { ServicesSection } from './components/ServicesSection';
import { MethodSection } from './components/MethodSection';
import { GymFacilitySection } from './components/GymFacilitySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { InstagramSection } from './components/InstagramSection';
import { QuickContactBanner } from './components/QuickContactBanner';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ConsultationModal } from './components/ConsultationModal';

export default function App() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] font-sans selection:bg-[#C56A32]/40 selection:text-white">
      {/* Navigation Header */}
      <Header onOpenConsultation={() => setConsultationOpen(true)} />

      <main>
        {/* Hero Section */}
        <Hero onOpenConsultation={() => setConsultationOpen(true)} />

        {/* Intro / Philosophy */}
        <IntroSection />

        {/* Denj Settimo - Studio Personal Coaching DS */}
        <CoachSection onOpenConsultation={() => setConsultationOpen(true)} />

        {/* Our Staff - Nutritionist Area */}
        <StaffSection onOpenConsultation={() => setConsultationOpen(true)} />

        {/* Partner Integration - Genesis Nutrition 25% Discount */}
        <PartnerNutritionSection />

        {/* Simona Before & After Interactive Transformation */}
        <TransformationsSection onOpenConsultation={() => setConsultationOpen(true)} />

        {/* Services & Pathways */}
        <ServicesSection onSelectService={() => setConsultationOpen(true)} />

        {/* Scientific 4-Step Method */}
        <MethodSection />

        {/* Inside the Gym / Facilities & Equipment */}
        <GymFacilitySection />

        {/* Testimonials from Piazza Armerina & Enna Clients */}
        <TestimonialsSection />

        {/* Instagram Feed / Community @olympiagymds */}
        <InstagramSection />

        {/* Fast Action Pre-Footer Banner */}
        <QuickContactBanner onOpenConsultation={() => setConsultationOpen(true)} />

        {/* Complete Contacts, Interactive Map & Lead Form */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Sticky WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Interactive Consultation / Assessment Modal */}
      <ConsultationModal 
        isOpen={consultationOpen} 
        onClose={() => setConsultationOpen(false)} 
      />
    </div>
  );
}
