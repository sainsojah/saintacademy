import { useEffect, type ReactNode } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { Pricing } from "@/components/site/Pricing";
import { Work } from "@/components/site/Work";
import { Demo } from "@/components/site/Demo";
import { Faq } from "@/components/site/Faq";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { FloatingCta } from "@/components/site/FloatingCta";
import { Stats } from "@/components/site/Stats";
import { Testimonials } from "@/components/site/Testimonials";
import { FinalCta } from "@/components/site/FinalCta";
import { ServicePageView } from "@/components/site/ServicePage";
import { Privacy } from "@/components/site/Privacy";
import { NotFound } from "@/components/site/NotFound";
import { Analytics, RouteSeo, ScrollManager } from "@/components/site/RouteEffects";
import { ClientEffects } from "@/components/motion/ClientEffects";
import { Marquee } from "@/components/motion/Marquee";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { servicePages } from "@/lib/services";
import { faqs, marqueeItems, steps } from "@/lib/content";
import { trackWhatsAppClicks } from "@/lib/site";

function Home() {
  return (
    <>
      <Hero />
      <Marquee items={marqueeItems} />
      <Services />
      <Stats />
      <Process steps={steps} />
      <Pricing />
      <Work />
      <Demo />
      <Testimonials />
      <Faq items={faqs} />
      <Contact />
      <FinalCta />
    </>
  );
}

function PageFade({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="animate-fade-up">
      {children}
    </div>
  );
}

export default function App() {
  useEffect(() => trackWhatsAppClicks(), []);
  return (
    <div id="top" className="relative flex min-h-screen flex-col overflow-x-clip">
      <SmoothScroll />
      <ScrollProgress />
      <ClientEffects />
      <div className="paper-grain" aria-hidden="true" />
      <ScrollManager />
      <RouteSeo />
      <Analytics />
      <Header />
      <main className="relative z-10 flex-1">
        <PageFade>
          <Routes>
            <Route path="/" element={<Home />} />
            {servicePages.map((s) => (
              <Route key={s.slug} path={s.path} element={<ServicePageView page={s} />} />
            ))}
            <Route path="/privacy/" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageFade>
      </main>
      <Footer />
      <FloatingCta />
    </div>
  );
}
