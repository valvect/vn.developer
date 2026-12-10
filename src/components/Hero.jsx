import { useState } from "react";
import PortraitParticles from "./PortraitParticles";
import Globe from "./Globe";

export default function Hero({ scrollToId }) {
  // Положение шара задаёт портрет: шар стоит под левой рукой на фото
  const [pos, setPos] = useState(null);
  const style = pos
    ? {
        left: Math.max(pos.x - (pos.mobile ? 60 : 250), 16),
        top: pos.y - (pos.mobile ? 20 : 40),
      }
    : undefined;
  return (
    <section id="hero">
      <PortraitParticles onLayout={setPos} />
      <div className="location" style={style}>
        <Globe />
      </div>
      <div className="hero-copy">
        <svg
          className="hero-arrow"
          viewBox="0 0 24 24"
          width="26"
          height="26"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          aria-hidden="true"
        >
          <path d="M5 5l14 14M19 8v11H8" />
        </svg>
        <h1>
          Создаю сайты, <em>которые работают на ваш бизнес</em>
        </h1>
        <p className="lead">
          Помогаю бизнесу и экспертам превратить идею в сайт, который привлекает
          внимание, вызывает доверие и приводит заявки. От идеи до готового
          инструмента для роста.
        </p>
        <div className="hero-btns">
          <button className="pill" onClick={() => scrollToId("contacts")}>
            Обсудить проект
          </button>
          <button className="lnk" onClick={() => scrollToId("work")}>
            Смотреть работы{" "}
            <svg
              viewBox="0 0 12 12"
              width="11"
              height="11"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              aria-hidden="true"
            >
              <path d="M2 2l8 8M10 4v6H4" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
