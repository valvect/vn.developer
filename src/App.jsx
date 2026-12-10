import { useRef, useCallback } from "react";
import { useView, useReveal, useProgress, LEGAL } from "./hooks";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Contacts from "./components/Contacts";
import Home from "./pages/Home";
import ServicesPage from "./pages/ServicesPage";
import FormatsPage from "./pages/FormatsPage";
import LegalPage from "./pages/LegalPage";
import Dock from "./components/Dock";
import CursorRing from "./components/CursorRing";
import CookieBanner from "./components/CookieBanner";

export default function App() {
  const [view, go] = useView();
  const prog = useRef(null);
  useProgress(prog);
  useReveal(view);

  // Прокрутка к секции; если мы не на главной — сначала переходим на неё
  const scrollToId = useCallback(
    (id) => {
      const jump = () =>
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      if (id !== "contacts" && view !== "home") {
        go("home");
        setTimeout(jump, 150);
      } else jump();
    },
    [view, go],
  );

  return (
    <>
      <div id="prog" ref={prog} />
      <Nav view={view} go={go} scrollToId={scrollToId} />
      <a
        className="ai"
        href="https://t.me/val_vect"
        target="_blank"
        rel="noopener noreferrer"
      >
        Связаться в Telegram
      </a>
      <main className="view on" key={view}>
        {view === "home" && <Home go={go} scrollToId={scrollToId} />}
        {view === "services" && <ServicesPage scrollToId={scrollToId} />}
        {view === "formats" && <FormatsPage scrollToId={scrollToId} />}
        {LEGAL.includes(view) && <LegalPage doc={view} />}
      </main>
      {!LEGAL.includes(view) && <Contacts />}
      <Footer />
      <Dock view={view} go={go} />
      <CookieBanner />
      <CursorRing />
    </>
  );
}
