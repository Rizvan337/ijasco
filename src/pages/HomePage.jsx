import Navbar from "../components/layout/Navbar.jsx";
import HeroSection from "../components/layout/HeroSection.jsx";
import CollectionsSection from "../components/layout/CollectionsSection.jsx";
import HowItWorksSection from "../components/layout/HowItWorksSection.jsx";
import OurStorySection from "../components/layout/OurStorySection.jsx";
import ContactSection from "../components/layout/ContactSection.jsx";

function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <CollectionsSection />
        <HowItWorksSection />
        <OurStorySection />
        <ContactSection />
      </main>
    </>
  );
}

export default HomePage;
