import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Legacy } from "./components/sections/Legacy";
import { Products } from "./components/sections/Products";
import { Ring3D } from "./components/sections/Ring3D";
import { Experience } from "./components/sections/Experience";
import { Differentials } from "./components/sections/Differentials";
import { CTA } from "./components/sections/CTA";

export default function Home() {
  return (
    <main className="relative bg-wine-dark text-cream">
      <Navbar />
      <Hero />
      <About />
      <Legacy />
      <Products />
      <Ring3D />
      <Experience />
      <Differentials />
      <CTA />
      <Footer />
    </main>
  );
}
