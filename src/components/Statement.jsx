import { useEffect, useRef } from "react";
const TEXT =
  "Я говорю на одном языке и с заказчиком, и с дизайнером, и с разработчиком. Комплексное понимание дизайна и разработки позволяет быстрее принимать решения, уменьшать количество ошибок при передаче макетов в разработку и контролировать качество конечного продукта.";
// Слова «зажигаются» по мере прокрутки
export default function Statement() {
  const ref = useRef(null);
  useEffect(() => {
    const f = () => {
      const p = ref.current,
        ws = p.children,
        r = p.getBoundingClientRect();
      const t = Math.min(
        1,
        Math.max(
          0,
          (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35),
        ),
      );
      [...ws].forEach((w, i) => w.classList.toggle("on", i / ws.length < t));
    };
    addEventListener("scroll", f, { passive: true });
    f();
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <section id="st">
      <div className="wrap">
        <div className="mono rv" style={{ marginBottom: 40 }}>
          / 00 — Подход
        </div>
        <p ref={ref}>
          {TEXT.split(" ").map((w, i) => (
            <span key={i} className="w">
              {w + " "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
