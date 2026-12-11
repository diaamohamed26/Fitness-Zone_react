import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import AboutPreview from "../components/home/AboutPreview";
import Programs from "../components/home/Programs";
import Trainers from "../components/home/Trainers";
import Pricing from "../components/home/Pricing";
import Testimonials from "../components/home/Testimonials";
import CTA from "../components/home/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutPreview />
      <Programs />
      <Trainers />
      <Pricing />
      <Testimonials />
      <CTA />
    </>
  );
}
