import Navbar from "../components/layout/Navbar.jsx";
import HeroSection from "../components/layout/HeroSection.jsx";
import CollectionsSection from "../components/layout/CollectionsSection.jsx";
import HowItWorksSection from "../components/layout/HowItWorksSection.jsx";

function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <CollectionsSection />
        <HowItWorksSection />
      </main>
    </>
  );
}

export default HomePage;
