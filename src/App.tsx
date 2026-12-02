import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { CaseStudies } from "./components/CaseStudies";
import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Cursor } from "./components/Cursor";
import { ui } from "./content/site";
import { usePick } from "./i18n";
import { useInitialScroll } from "./scroll";

export default function App() {
  const t = usePick(ui);
  useInitialScroll();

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
