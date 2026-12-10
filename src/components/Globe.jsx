import { useEffect, useRef, useState } from "react";
import { LAND } from "../landmask";

const TAU = Math.PI * 2;
const D2R = Math.PI / 180;
const SIZE = 96; // размер в CSS-пикселях (канвас рисуется в 2x)
const HOME = { lat: 55.75, lon: 37.62 }; 
const TZ = "Europe/Moscow";
const TILT = 20 * D2R;

// Точки на сфере (спираль Фибоначчи); для каждой заранее знаем, суша это или океан
const POINTS = (() => {
  const n = 1900,
    out = [],
    ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2,
      r = Math.sqrt(1 - y * y),
      th = ga * i;
    const lat = Math.asin(y),
      lon = Math.atan2(Math.sin(th) * r, Math.cos(th) * r);
    const row = Math.min(
      LAND.length - 1,
      Math.floor(((90 - lat / D2R) / 180) * LAND.length),
    );
    const col = Math.min(
      LAND[0].length - 1,
      Math.floor(((lon / D2R + 180) / 360) * LAND[0].length),
    );
    out.push({ lat, lon, land: LAND[row][col] === "1" });
  }
  return out;
})();

const plural = (n, a, b, c) => {
  const m = n % 100,
    k = n % 10;
  return m > 10 && m < 15 ? c : k === 1 ? a : k > 1 && k < 5 ? b : c;
};
const offsetH = (tz, d) => {
  const p = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hour12: false,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  }).formatToParts(d);
  const g = (t) => +p.find((x) => x.type === t).value;
  return (
    (Date.UTC(
      g("year"),
      g("month") - 1,
      g("day"),
      g("hour") % 24,
      g("minute"),
    ) -
      d.getTime()) /
    36e5
  );
};
function useClock() {
  const calc = () => {
    const d = new Date();
    const time = new Intl.DateTimeFormat("ru-RU", {
      timeZone: TZ,
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
    const diff = Math.round(offsetH(TZ, d) - offsetH("Europe/London", d));
    const note =
      diff === 0
        ? "Столько же, сколько в Лондоне"
        : diff > 0
          ? `На ${diff} ${plural(diff, "час", "часа", "часов")} впереди Лондона`
          : `На ${-diff} ${plural(-diff, "час", "часа", "часов")} позади Лондона`;
    return { time, note };
  };
  const [v, setV] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setV(calc()), 15000);
    return () => clearInterval(id);
  }, []);
  return v;
}

// Вращающийся точечный шар: тянется мышью/пальцем, по отпускании продолжает крутиться
function GlobeCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current,
      cx = cv.getContext("2d");
    const dpr = 2;
    cv.width = cv.height = SIZE * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rot = -HOME.lon * D2R + 0.5,
      vel = 0.004,
      drag = false,
      lastX = 0,
      raf = 0,
      visible = true;
    const R = SIZE / 2 - 3,
      C = SIZE / 2;

    const draw = () => {
      cx.clearRect(0, 0, SIZE, SIZE);
      cx.strokeStyle = "rgba(242,240,235,.22)";
      cx.lineWidth = 1;
      cx.beginPath();
      cx.arc(C, C, R, 0, TAU);
      cx.stroke();
      const sT = Math.sin(TILT),
        cT = Math.cos(TILT);
      const proj = (lat, lon) => {
        const l = lon + rot;
        const x = Math.cos(lat) * Math.sin(l),
          y = Math.sin(lat),
          z = Math.cos(lat) * Math.cos(l);
        return [x, y * cT - z * sT, y * sT + z * cT]; // z>0 — обращённая к нам сторона
      };
      for (const p of POINTS) {
        const [x, y, z] = proj(p.lat, p.lon);
        if (z < 0) {
          if (!p.land) continue;
          cx.fillStyle = "rgba(242,240,235,.07)";
          cx.fillRect(C + x * R, C - y * R, 1, 1);
          continue;
        }
        cx.fillStyle = p.land
          ? `rgba(242,240,235,${0.3 + z * 0.7})`
          : `rgba(242,240,235,${0.05 + z * 0.06})`;
        const s = p.land ? 1.5 : 1;
        cx.fillRect(C + x * R - s / 2, C - y * R - s / 2, s, s);
      }
      // метка «я здесь»
      const [mx, my, mz] = proj(HOME.lat * D2R, HOME.lon * D2R);
      if (mz > 0) {
        cx.fillStyle = "rgba(210,49,31,.28)";
        cx.beginPath();
        cx.arc(C + mx * R, C - my * R, 5, 0, TAU);
        cx.fill();
        cx.fillStyle = "#d2311f";
        cx.beginPath();
        cx.arc(C + mx * R, C - my * R, 2.4, 0, TAU);
        cx.fill();
      }
    };
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      if (!drag) {
        rot += vel;
        vel += (0.004 - vel) * 0.04;
      }
      draw();
    };
    draw();
    if (!reduce) raf = requestAnimationFrame(frame);

    const down = (e) => {
      drag = true;
      lastX = e.clientX;
      cv.classList.add("is-dragging");
      cv.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!drag) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      vel = dx * 0.012;
      rot += vel;
      if (reduce) draw();
    };
    const up = () => {
      drag = false;
      cv.classList.remove("is-dragging");
    };
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
    });
    io.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);
  return (
    <canvas
      ref={ref}
      className="globe-canvas"
      data-cursor="stick"
      aria-hidden="true"
      style={{ width: SIZE, height: SIZE }}
    />
  );
}

export default function Globe() {
  const { time, note } = useClock();
  return (
    <div className="globe font-regular">
      <GlobeCanvas />
      <p className="globe-text">
        <b>Москва</b>
        <span className="t">{time}</span>
        <br />
        <span className="n">{note}</span>
      </p>
    </div>
  );
}
