import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Cursor } from "./components/Cursor";
import { GuestProject } from "./pages/GuestProject";
import { gp } from "./content/guestProject";
import { gpKo } from "./content/guestProject.ko";
import { ui } from "./content/site";
import { LangProvider, usePick } from "./i18n";
import { useInitialScroll } from "./scroll";


const titles = { en: gp.meta.title, ko: gpKo.meta.title };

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
        <GuestProject />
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
