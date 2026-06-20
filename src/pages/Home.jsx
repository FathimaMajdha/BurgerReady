import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { FeaturedMenu } from "../components/FeaturedMenu";
import { About } from "../components/About";
import { Testimonials } from "../components/Testimonials";
import { Footer } from "../components/Footer";

export function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <FeaturedMenu />
        <About />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}