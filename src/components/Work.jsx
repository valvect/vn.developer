import { useRef } from "react";
import { projects } from "../data";
export default function Work() {
  const rail = useRef(null),
    st = useRef({ on: false, x: 0, l: 0 });
  const down = (e) => {
    if (e.pointerType === "mouse") {
      Object.assign(st.current, {
        on: true,
        x: e.clientX,
        l: rail.current.scrollLeft,
      });
      rail.current.style.scrollSnapType = "none";
    }
  };
  const move = (e) => {
    if (st.current.on)
      rail.current.scrollLeft = st.current.l - (e.clientX - st.current.x);
  };
  const up = () => {
    st.current.on = false;
    if (rail.current) rail.current.style.scrollSnapType = "";
  };
  return (
    <section id="work" style={{ paddingTop: 0 }}>
      <div className="wrap head">
        <div>
          <div className="mono rv" style={{ marginBottom: 20 }}>
            / 01 — Последние работы
          </div>
          <h2 className="rv">
            Избранные <em>кейсы</em>
          </h2>
        </div>
        <div className="mono">Потяните →</div>
      </div>
      <div
        className="rail"
        ref={rail}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerLeave={up}
      >
        {projects.map((p, i) => (
          <article className="card" key={p[0]}>
            <div className="mono">
              0{i + 1} — {p[1]}
            </div>
            <div className="shot" data-n={"0" + (i + 1)} />
            <div>
              <h3>{p[0]}</h3>
              <p>{p[2]}</p>
              <div className="tags">
                {p[3].map((t) => (
                  <span key={t}># {t}</span>
                ))}
              </div>
              <a
                className="mono more"
                href="https://t.me/Turnkey_websites"
                target="_blank"
                rel="noopener noreferrer"
              >
                Читать кейс подробно ↗
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="wrap">
        <div className="tg2 rv">
          <div>
            <div className="mono">Больше проектов</div>
            <div style={{ fontSize: 22, marginTop: 6 }}>
              Больше проектов, интерфейсов и технических кейсов — в Telegram.
            </div>
          </div>
          <a
            className="cta"
            href="https://t.me/Turnkey_websites"
            target="_blank"
            rel="noopener noreferrer"
          >
            Смотреть больше работ →
          </a>
        </div>
      </div>
    </section>
  );
}
