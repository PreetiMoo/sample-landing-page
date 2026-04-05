import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/layout/Navbar";
import { LoadingScreen } from "./components/ui/LoadingScreen";
import { WhatsAppFloat } from "./components/ui/WhatsAppFloat";
import { Hero } from "./components/sections/Hero";
import { TrustedBy } from "./components/sections/TrustedBy";
import { Services } from "./components/sections/Services";
import { HowItWorks } from "./components/sections/HowItWorks";
import { ProjectsShowcase } from "./components/sections/ProjectsShowcase";
import { Features } from "./components/sections/Features";
import { Testimonials } from "./components/sections/Testimonials";
import { Pricing } from "./components/sections/Pricing";
import { CTA } from "./components/sections/CTA";
import { Footer } from "./components/sections/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const minDisplay = 850;
    const start = performance.now();
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const done = () => {
      const elapsed = performance.now() - start;
      const wait = Math.max(0, minDisplay - elapsed);
      timeoutId = window.setTimeout(() => setLoading(false), wait);
    };
    if (document.readyState === "complete") {
      done();
    } else {
      window.addEventListener("load", done, { once: true });
    }
    return () => {
      window.removeEventListener("load", done);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      <LoadingScreen visible={loading} />
      <MotionConfig reducedMotion="user">
        <div className={loading ? "invisible" : "visible"} aria-hidden={loading}>
          <Navbar />
          <main>
            <Hero />
            <TrustedBy />
            <Services />
            <HowItWorks />
            <ProjectsShowcase />
            <Features />
            <Testimonials />
            <Pricing />
            <CTA />
          </main>
          <Footer />
          <WhatsAppFloat />
        </div>
      </MotionConfig>
    </>
  );
}
