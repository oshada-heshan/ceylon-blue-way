import ProductCategories from "../components/home/ProductCategories";
import Navbar from "../components/layout/Navbar";
import WhyChooseUs from "../components/home/WhyChooseUs";
import HowItWorks from "../components/home/HowItWorks";
import AboutUs from "../components/home/AboutUs";
import ExportCTA from "../components/home/ExportCTA";
import Footer from "../components/home/Footer";
import Hero from "../components/home/Hero";

function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductCategories />
      <WhyChooseUs />
      <HowItWorks />
      <AboutUs />
      <ExportCTA />
      <Footer />
    </main>
  );
}

export default Home;
