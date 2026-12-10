import { services, stack, steps, why, faq } from "../data";
import { useState } from "react";

const Head = ({ n, title, right, children }) => (
  <div className="head">
    <div>
      <div className="mono rv" style={{ marginBottom: 20 }}>
        {n}
      </div>
      <h2 className="rv">{title}</h2>
    </div>
    {right}
    {children}
  </div>
);

export function Services({ go }) {
  return (
    <section id="services" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Head
          n="/ 03 — Что я делаю"
          title="Услуги"
          right={
            <button className="cta" onClick={() => go("services")}>
              Все 14 форматов →
            </button>
          }
        />
        {services.map((s, i) => (
          <div className="row rv" key={s[0]}>
            <div className="mono num">0{i + 1}</div>
            <h3>{s[0]}</h3>
            <ul>
              {s[1].map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Head
          n="/ 04 — Мой стек"
          title="Инструменты"
          right={<div className="mono">Наведите на технологию</div>}
        />
        {stack.map((k) => (
          <div className="row rv" key={k[0]}>
            <div className="mono">{k[0]}</div>
            <div className="chips">
              {k[1].split(",").map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Head
          n="/ 05 — Как я работаю"
          title={
            <>
              Семь <em>шагов</em>
            </>
          }
        />
        <div className="steps">
          {steps.map((t, i) => (
            <div className="step" key={t[0]}>
              <div className="mono">0{i + 1}</div>
              <h3>{t[0]}</h3>
              <p>{t[1]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section id="why" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Head
          n="/ 06 — Почему я"
          title={
            <>
              Почему <em>я?</em>
            </>
          }
        />
        <div className="why">
          {why.map((w, i) => (
            <div className="rv" key={w[0]}>
              <div className="mono" style={{ color: "var(--acc)" }}>
                0{i + 1}
              </div>
              <h3>{w[0]}</h3>
              <p>{w[1]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Telegram() {
  const items = [
    [
      "01",
      "Больше работ",
      "На сайте — избранное. В Telegram я публикую больше проектов.",
    ],
    ["02", "Кейсы", "Полные разборы: что было, что сделано, какой результат."],
    [
      "03",
      "Примеры интерфейсов",
      "Интерфейсы, компоненты и технические решения.",
    ],
  ];
  return (
    <section id="tg">
      <div className="wrap">
        <div className="mono rv">Telegram</div>
        <h2 className="rv" style={{ marginTop: 16 }}>
          Больше, чем <em>портфолио</em>
        </h2>
        <div className="tgl">
          {items.map((x) => (
            <div className="rv" key={x[0]}>
              <div className="mono">{x[0]}</div>
              <h3 style={{ fontSize: 28, margin: "10px 0" }}>{x[1]}</h3>
              <p>{x[2]}</p>
            </div>
          ))}
        </div>
        <a
          className="cta"
          href="https://t.me/val_vect"
          target="_blank"
          rel="noopener noreferrer"
        >
          Перейти в Telegram →
        </a>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq">
      <div className="wrap">
        <Head
          n="/ 07 — Вопросы и ответы"
          title={
            <>
              Частые <em>вопросы</em>
            </>
          }
          right={
            <div className="mono">
              Не нашли свой вопрос? Спросите в заявке, отвечу лично.
            </div>
          }
        />
        {faq.map((f, i) => (
          <div className={"q" + (open === i ? " open" : "")} key={f[0]}>
            <button onClick={() => setOpen(open === i ? null : i)}>
              <span className="mono">0{i + 1}</span>
              <span>{f[0]}</span>
              <i>+</i>
            </button>
            <div>
              <p>{f[1]}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Audit({ scrollToId }) {
  return (
    <section id="audit" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="mono rv" style={{ marginBottom: 24 }}>
          / Консультация
        </div>
        <h2 className="rv" style={{ maxWidth: 1100 }}>
          Проведу аудит вашей задачи и подберу <em>формат сайта</em>
        </h2>
        <p
          className="rv"
          style={{ color: "var(--mut)", maxWidth: 560, margin: "32px 0" }}
        >
          Разберу задачу, покажу, с чего начать, и предложу подходящий формат
          сайта. Первый разговор — бесплатно.
        </p>
        <button className="cta fill" onClick={() => scrollToId("contacts")}>
          Записаться →
        </button>
      </div>
    </section>
  );
}
