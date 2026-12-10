import Navbar from "../components/layout/Navbar.jsx";
import HeroSection from "../components/layout/HeroSection.jsx";
import CollectionsSection from "../components/layout/CollectionsSection.jsx";

function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <CollectionsSection />
      </main>
    </>
  );
}

export default HomePage;
