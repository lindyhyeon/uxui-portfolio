import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Cursor } from "./components/Cursor";
import { JoiProject } from "./pages/JoiProject";
import { jp } from "./content/joiProject";
import { jpKo } from "./content/joiProject.ko";
import { ui } from "./content/site";
import { LangProvider, usePick } from "./i18n";
import { useInitialScroll } from "./scroll";


const titles = { en: jp.meta.title, ko: jpKo.meta.title };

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
        <JoiProject />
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
