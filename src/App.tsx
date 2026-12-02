import { useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { CaseStudies } from "./components/CaseStudies";
import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Cursor } from "./components/Cursor";
import { ui } from "./content/site";
import { usePick } from "./i18n";

export default function App() {
  const t = usePick(ui);
  // Arriving from another page with a hash (e.g. index.html#work): the browser
  // tries to scroll before React has rendered, so jump to the section once it exists.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <CaseStudies />
        <About />
      </main>
      <Footer />
      <Cursor />
    </>
  );
}
