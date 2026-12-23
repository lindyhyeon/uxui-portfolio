import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Cursor } from "./components/Cursor";
import { MeetingProject } from "./pages/MeetingProject";
import { mr } from "./content/meetingProject";
import { mrKo } from "./content/meetingProject.ko";
import { ui } from "./content/site";
import { LangProvider, usePick } from "./i18n";
import { useInitialScroll } from "./scroll";


const titles = { en: mr.meta.title, ko: mrKo.meta.title };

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
        <MeetingProject />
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
