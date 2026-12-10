import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Statement from "../components/Statement";
import Work from "../components/Work";
import About from "../components/About";
import {
  Services,
  Stack,
  Process,
  Why,
  Telegram,
  Faq,
  Audit,
} from "../components/Sections";

export default function Home({ go, scrollToId }) {
  return (
    <>
      <Hero scrollToId={scrollToId} />
      <Marquee />
      <Statement />
      <Work />
      <About />
      <Services go={go} />
      <Stack />
      <Process />
      <Why />
      <Telegram />
      <Faq />
      <Audit scrollToId={scrollToId} />
    </>
  );
}
