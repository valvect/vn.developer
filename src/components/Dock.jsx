// Переключатель разделов + кнопка настроек cookie
export default function Dock({ view, go }) {
  const tab = (v, label) => (
    <button className={view === v ? "on" : ""} onClick={() => go(v)}>
      {label}
    </button>
  );
  return (
    <div className="dock" role="toolbar" aria-label="Быстрая навигация">
      {tab("home", "Сайт")}
      {tab("services", "Услуги")}
      {tab("formats", "Цены")}
      <span className="sep" />
      <button
        className="ck"
        aria-label="Настройки cookie"
        title="Настройки cookie"
        onClick={() => dispatchEvent(new Event("cookie:open"))}
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-5-5z" />
          <circle cx="8.5" cy="11" r=".6" fill="currentColor" />
          <circle cx="12" cy="15.5" r=".6" fill="currentColor" />
          <circle cx="15.5" cy="13" r=".6" fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}
