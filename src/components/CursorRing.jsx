import { useEffect, useRef } from "react";

// Кольцо-курсор: плавно следует за мышью, увеличивается над шаром и ссылками
export default function CursorRing() {
  const ref = useRef(null);
  useEffect(() => {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const el = ref.current;
    let x = -100,
      y = -100,
      cx = x,
      cy = y,
      s = 1,
      ts = 1,
      raf = 0;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target.closest?.(
        '[data-cursor="stick"],a,button,input,textarea,label',
      );
      ts = !t ? 1 : t.dataset?.cursor === "stick" ? 3 : 1.7;
      el.style.opacity = 1;
    };
    const out = () => {
      el.style.opacity = 0;
    };
    const loop = () => {
      raf = requestAnimationFrame(loop);
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      s += (ts - s) * 0.18;
      el.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%) scale(${s})`;
    };
    addEventListener("pointermove", move);
    document.addEventListener("pointerleave", out);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", out);
    };
  }, []);
  return <div className="ring" ref={ref} aria-hidden="true" />;
}
