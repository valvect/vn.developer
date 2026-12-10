export default function Consult({ scrollToId }) {
  return (
    <div className="tg2" style={{ marginTop: 60 }}>
      <div>
        <div className="mono">Консультация</div>
        <div style={{ fontSize: 24, marginTop: 6 }}>
          Проведу аудит вашей задачи и подберу формат сайта. Первый разговор —
          бесплатно.
        </div>
      </div>
      <button className="cta fill" onClick={() => scrollToId("contacts")}>
        Записаться →
      </button>
    </div>
  );
}
