export default function About() {
  return (
    <section id="about">
      <div className="wrap grid2">
        <div>
          <div className="mono rv" style={{ marginBottom: 24 }}>
            / 02 — Обо мне
          </div>
          <div className="big rv">
            VN<em>/</em>
            <br />
            dev
          </div>
        </div>
        <div className="rv">
          <h2 style={{ fontSize: "clamp(32px,4.4vw,64px)", marginBottom: 32 }}>
            Один специалист на всех этапах:{" "}
            <em>от дизайна до готового продукта.</em>
          </h2>
          <p style={{ color: "#c9c6c0", maxWidth: 640, marginBottom: 18 }}>
            Занимаюсь web-разработкой и создаю сайты под ключ — от этапа дизайна
            и проектирования интерфейса до разработки и публикации в сети.
          </p>
          <p style={{ color: "var(--mut)", maxWidth: 640 }}>
            Понимаю одновременно, как должен выглядеть продукт, как пользователь
            будет им пользоваться и как интерфейс реализовать технически.
          </p>
          <div className="kpis">
            <div>
              <b>5+</b>
              <span className="mono">лет UX/UI Product Design</span>
            </div>
            <div>
              <b>20+</b>
              <span className="mono">реализованных проектов</span>
            </div>
            <div>
              <b>100%</b>
              <span className="mono">адаптивная разработка</span>
            </div>
          </div>
          <div className="mono" style={{ marginTop: 12 }}>
            Образование: профильное, графический дизайн
          </div>
        </div>
      </div>
    </section>
  );
}
