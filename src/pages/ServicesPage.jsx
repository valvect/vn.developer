import { catalog } from "../data";
import Consult from "../components/Consult";
export default function ServicesPage({ scrollToId }) {
  return (
    <div className="wrap page pg">
      <div className="mono crumbs">Главная / Услуги · Каталог</div>
      <h1 className="rv">
        Услу<em>ги</em>
      </h1>
      <div className="head" style={{ marginTop: 36 }}>
        <p style={{ maxWidth: 560, color: "#c9c6c0" }}>
          Разрабатываю сайты и лендинги под ключ. Ниже все форматы работы: от
          сайта под нишу до дизайна и фирменного стиля.
        </p>
        <div className="mono">14 форматов работы под ключ</div>
      </div>
      {catalog.map((g) => (
        <div className="grp" key={g[0]}>
          <div className="head">
            <h2 className="rv">{g[0]}</h2>
            <p style={{ color: "var(--mut)" }}>{g[1]}</p>
          </div>
          {g[2].map((r, i) => (
            <div className="pr rv" key={r[0]}>
              <div className="mono">0{i + 1}</div>
              <h3>{r[0]}</h3>
              <div className="d">{r[1]}</div>
              <div className="price">от {r[2]} ₽</div>
            </div>
          ))}
        </div>
      ))}
      <p className="note">
        Цены ориентировочные, указаны «от» и зависят от сложности проекта.
        Точную стоимость называю после обсуждения задачи.
      </p>
      <Consult scrollToId={scrollToId} />
    </div>
  );
}
