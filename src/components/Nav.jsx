import { useEffect, useState } from "react";
import vaLogo from "../assets/va.svg";

export default function Nav({ view, go, scrollToId }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [open]);

  const to = (fn) => (e) => {
    e.preventDefault();
    setOpen(false);
    fn();
  };
  const home = () => go("home");
  const sec = (id) => () => scrollToId(id);
  const items = [
    ["Главная", home],
    ["Работы", sec("work")],
    ["Обо мне", sec("about")],
    ["Услуги", () => go("services")],
    ["Цены", () => go("formats")],
    ["Контакты", sec("contacts")],
  ];
  return (
    <>
      <nav>
        <a href="#" className="n-logo" onClick={to(home)}>
          <img
            src={vaLogo}
            alt="VA"
            width="28"
            height="17"
            style={{ display: "block" }}
          />
          Valeria Novoselova
        </a>
        <span className="n-tag">Web-разработчик · UX/UI дизайнер</span>
        <span className="n-status">
          <i className="live" />
          Открыта к проектам
        </span>
        <div className="n-links">
          <a href="#" onClick={to(sec("about"))}>
            Обо мне
          </a>
          <a href="#" onClick={to(sec("work"))}>
            Работы
          </a>
          <a href="#contacts" onClick={to(sec("contacts"))}>
            Контакты
          </a>
        </div>
        <button
          className="n-menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Закрыть" : "Меню"}{" "}
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
            style={{
              display: "block",
              transition: "transform .4s",
              transform: open ? "rotate(180deg)" : "none",
            }}
          >
            <path d="M5 5l14 14M19 8v11H8" />
          </svg>
        </button>
      </nav>
      <div className={"menu" + (open ? " open" : "")} aria-hidden={!open}>
        <ul>
          {items.map(([l, fn], i) => (
            <li
              key={l}
              style={{ transitionDelay: open ? i * 45 + 120 + "ms" : "0ms" }}
            >
              <a
                href="#"
                tabIndex={open ? 0 : -1}
                className={
                  (l === "Услуги" && view === "services") ||
                  (l === "Цены" && view === "formats")
                    ? "on"
                    : ""
                }
                onClick={to(fn)}
              >
                <span className="mono">0{i + 1}</span>
                {l}
              </a>
            </li>
          ))}
        </ul>
        <div className="menu-foot mono">
          <a
            href="#privacy"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            Политика конфиденциальности
          </a>
          <a
            href="#terms"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            Пользовательское соглашение
          </a>
          <a
            href="#cookies"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            Cookie
          </a>
        </div>
      </div>
    </>
  );
}
