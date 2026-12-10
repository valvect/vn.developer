import { useState } from "react";
import { formats } from "../data";
import Consult from "../components/Consult";
export default function FormatsPage({ scrollToId }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="wrap page pg">
      <div className="mono crumbs">Главная / Форматы и цены</div>
      <h1 className="rv">
        Фор<em>маты</em>
      </h1>
      <div className="head" style={{ marginTop: 36 }}>
        <p style={{ maxWidth: 560, color: "#c9c6c0" }}>
          Форматы работы с нами. Разрабатываю сайты и лендинги: от дизайна до
          публикации. Состав собираю под вашу задачу на разборе.
        </p>
        <div>
          <button className="cta fill" onClick={() => scrollToId("contacts")}>
            Получить разбор →
          </button>
          <div className="mono" style={{ marginTop: 12 }}>
            Везде «от». Точную вилку называю на разборе. 30 минут, бесплатно.
          </div>
        </div>
      </div>
      {formats.map((g) => (
        <div className="grp" key={g[0]}>
          <div className="head">
            <h2 className="rv">
              <em>{g[0]}</em> {g[1]}
            </h2>
            <div className="mono">{g[2].length} формат(а)</div>
          </div>
          <div className="fm">
            {g[2].map((r, i) => {
              const id = g[0] + i;
              return (
                <div
                  className={"pr q" + (open === id ? " open" : "")}
                  key={r[0]}
                >
                  <div className="mono">0{i + 1}</div>
                  <h3>{r[0]}</h3>
                  <div className="price">от {r[2]} ₽</div>
                  <div className="det">
                    <p>{r[1]}</p>
                  </div>
                  <button
                    className="mono"
                    style={{
                      gridColumn: 2,
                      textAlign: "left",
                      color: "var(--acc)",
                      padding: 0,
                      display: "block",
                      width: "auto",
                      fontSize: 11,
                    }}
                    onClick={() => setOpen(open === id ? null : id)}
                  >
                    Подробнее {open === id ? "−" : "+"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <Consult scrollToId={scrollToId} />
    </div>
  );
}
