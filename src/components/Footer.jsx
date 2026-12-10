export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="big2">
          Valeria
          <br />
          Novoselova
        </div>
        <div className="r mono">
          <span>Web Developer / UX/UI Designer</span>
          <span>Все права защищены © 2026</span>
          <span>
            <a href="https://t.me/val_vect">Telegram</a> ·{" "}
            <a href="https://vk.com/val_now">ВКонтакте</a> ·{" "}
            <a href="https://t.me/Turnkey_websites">Portfolio</a>
          </span>
        </div>
        <div className="r mono">
          <span>
            Валерия Новосёлова · самозанятая (НПД) · ИНН 920161185381 ·
            v_lelik_v260702@mail.ru
          </span>
          <span className="legal-links">
            <a href="#privacy">Политика конфиденциальности</a> ·{" "}
            <a href="#consent">Согласие на обработку ПДн</a> ·{" "}
            <a href="#terms">Пользовательское соглашение</a> ·{" "}
            <a href="#cookies">Cookie</a> ·{" "}
            <button onClick={() => dispatchEvent(new Event("cookie:open"))}>
              Настройки cookie
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
