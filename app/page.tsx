import Header from '@/components/Header'
import Hero from '@/components/Hero'
import DisorderSection from '@/components/DisorderSection'
import LeversSection from '@/components/LeversSection'
import ServicesSection from '@/components/ServicesSection'
import PortfolioSection from '@/components/PortfolioSection'
import WhyChooseSection from '@/components/WhyChooseSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import ProcessSection from '@/components/ProcessSection'
import TeamSection from '@/components/TeamSection'
import PartnersSection from '@/components/PartnersSection'
import FiscalCalendarSection from '@/components/FiscalCalendarSection'
import FAQSection from '@/components/FAQSection'
import CTASection from '@/components/CTASection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DisorderSection />
        <LeversSection />
        <ServicesSection />
        <PortfolioSection />
        <WhyChooseSection />
        <TeamSection />
        <PartnersSection />
        <ProcessSection />
        <FiscalCalendarSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
