// TÁC GIẢ: THÀNH VIÊN 1 — tích hợp các component của cả nhóm
import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx";
import LogoCloud from "./components/LogoCloud/LogoCloud.jsx";
import Features from "./components/Features/Features.jsx";
import Benefits from "./components/Benefits/Benefits.jsx";
import Testimonials from "./components/Testimonials/Testimonials.jsx";
import Pricing from "./components/Pricing/Pricing.jsx";
import FAQ from "./components/FAQ/FAQ.jsx";
import Footer from "./components/Footer/Footer.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <LogoCloud />
        <Features />
        <Benefits />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}