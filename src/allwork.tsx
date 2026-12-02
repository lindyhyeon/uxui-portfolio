import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Cursor } from "./components/Cursor";
import { AllworkProject } from "./pages/AllworkProject";
import { aw } from "./content/allworkProject";
import { awKo } from "./content/allworkProject.ko";
import { ui } from "./content/site";
import { LangProvider, usePick } from "./i18n";
import { useInitialScroll } from "./scroll";


const titles = { en: aw.meta.title, ko: awKo.meta.title };

function Page() {
  const t = usePick(ui);
  useInitialScroll();
  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <Header />
      <main id="main">
        <AllworkProject />
      </main>
      <Footer />
      <Cursor />
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LangProvider titles={titles}>
      <Page />
    </LangProvider>
  </StrictMode>,
);
