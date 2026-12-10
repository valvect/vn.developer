import { useEffect, useState } from "react";
import { getConsent, saveConsent } from "../consent";

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  const [detail, setDetail] = useState(false);
  const [an, setAn] = useState(false);

  useEffect(() => {
    const c = getConsent();
    if (!c) {
      const id = setTimeout(() => setShow(true), 900);
      return () => clearTimeout(id);
    }
    setAn(c.analytics);
  }, []);
  useEffect(() => {
    const open = () => {
      setAn(!!getConsent()?.analytics);
      setDetail(true);
      setShow(true);
    };
    addEventListener("cookie:open", open);
    return () => removeEventListener("cookie:open", open);
  }, []);

  const done = (a) => {
    saveConsent(a);
    setAn(a);
    setShow(false);
    setDetail(false);
  };
  if (!show) return null;
  return (
    <div
      className="cookie"
      role="dialog"
      aria-label="Использование файлов cookie"
    >
      <p>
        Сайт использует файлы cookie: необходимые — для работы, аналитические —
        только с вашего согласия. Подробнее — в{" "}
        <a href="#cookies">Политике cookie</a>.
      </p>
      {detail && (
        <div className="ck-opts">
          <label>
            <input type="checkbox" checked disabled />
            <span>
              <b>Необходимые</b> — работа сайта и запоминание вашего выбора.
              Отключить нельзя.
            </span>
          </label>
          <label>
            <input
              type="checkbox"
              checked={an}
              onChange={(e) => setAn(e.target.checked)}
            />
            <span>
              <b>Аналитические</b> — обезличенная статистика посещений.
            </span>
          </label>
        </div>
      )}
      <div className="ck-btns">
        {detail ? (
          <button className="pill" onClick={() => done(an)}>
            Сохранить выбор
          </button>
        ) : (
          <>
            <button className="pill" onClick={() => done(true)}>
              Принять все
            </button>
            <button className="pill ghost" onClick={() => done(false)}>
              Только необходимые
            </button>
            <button className="lnk" onClick={() => setDetail(true)}>
              Настроить
            </button>
          </>
        )}
      </div>
    </div>
  );
}
