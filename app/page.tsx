import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { ServicesSection } from "@/components/services-section"
import { CertificationsSection } from "@/components/certifications-section"
import { PartnersSection } from "@/components/partners-section"
import { WhyMtpSection } from "@/components/why-mtp-section"
import { ClientsSection } from "@/components/clients-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <CertificationsSection />
      <PartnersSection />
      <WhyMtpSection />
      <ClientsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
