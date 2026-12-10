import { useState } from "react";

export default function Contacts() {
  const [f, setF] = useState({
    name: "",
    contact: "",
    task: "",
    ok: false,
    website: "",
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const set = (k) => (e) =>
    setF({ ...f, [k]: k === "ok" ? e.target.checked : e.target.value });
  const ready = f.name && f.contact && f.task && f.ok;

  const submit = async (e) => {
    e.preventDefault();
    if (!ready || sending) return;
    if (f.website) {
      setSent(true);
      return;
    }
    setSending(true);
    setError("");
    try {
      const { supabase } = await import("../supabase");
      const { error } = await supabase.from("leads").insert({
        name: f.name.trim(),
        contact: f.contact.trim(),
        task: f.task.trim(),
        consent: f.ok,
      });
      if (error) throw error;
      setSent(true);
    } catch (err) {
      console.error(err);
      setError(
        "Не удалось отправить. Попробуйте ещё раз или напишите в Telegram.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contacts">
      <div className="wrap">
        <div className="mono rv" style={{ marginBottom: 24 }}>
          / Контакты
        </div>
        <h2 className="rv">
          Есть идея?
          <br />
          <em>Превратим её</em> в работающий продукт
        </h2>
        <form
          className="form"
          style={{ marginTop: 56, position: "relative" }}
          onSubmit={submit}
        >
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: "absolute", left: "-9999px" }}
            value={f.website}
            onChange={set("website")}
          />
          <input
            placeholder="Ваше имя"
            required
            value={f.name}
            onChange={set("name")}
          />
          <input
            placeholder="Telegram / ВКонтакте / телефон / email"
            required
            value={f.contact}
            onChange={set("contact")}
          />
          <textarea
            rows="2"
            placeholder="Коротко о задаче"
            required
            value={f.task}
            onChange={set("task")}
          />
          <label>
            <input
              type="checkbox"
              required
              checked={f.ok}
              onChange={set("ok")}
              style={{ width: "auto", padding: 0, marginTop: 4 }}
            />
            <span>
              Даю{" "}
              <a href="#consent" target="_blank" rel="noopener noreferrer">
                согласие на обработку персональных данных
              </a>{" "}
              и ознакомлен(а) с{" "}
              <a href="#privacy" target="_blank" rel="noopener noreferrer">
                Политикой конфиденциальности
              </a>{" "}
              и{" "}
              <a href="#terms" target="_blank" rel="noopener noreferrer">
                Пользовательским соглашением
              </a>
            </span>
          </label>
          {sent ? (
            <p className="mono" style={{ color: "var(--acc)", paddingTop: 8 }}>
              Заявка отправлена — свяжусь с вами в ближайшее время ✓
            </p>
          ) : (
            <div className="form-btns">
              <button
                className="cta fill"
                type="submit"
                disabled={!ready || sending}
              >
                {sending ? "Отправляю…" : "Я свяжусь с вами →"}
              </button>
              {error && (
                <p
                  className="mono"
                  style={{ color: "var(--acc)", paddingTop: 8 }}
                >
                  {error}
                </p>
              )}
            </div>
          )}
        </form>
        <div className="soc mono">
          <a
            href="https://t.me/val_vect"
            target="_blank"
            rel="noopener noreferrer"
          >
            Telegram ↗
          </a>
          <a
            href="https://vk.com/val_now"
            target="_blank"
            rel="noopener noreferrer"
          >
            ВКонтакте ↗
          </a>
        </div>
      </div>
    </section>
  );
}
