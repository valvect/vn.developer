import { useEffect, useRef } from "react";
import portraitUrl from "../assets/portrait.webp";

const TAU = Math.PI * 2;
const ALPHAS = [0.3, 0.45, 0.62, 0.82, 1]; // яркость точек по «корзинам»
const FG = "242,240,235"; // цвет точек (var(--fg))
const ACC = "210,49,31"; // акцентные красные точки (var(--acc))
const RMAX = 190; // максимальный радиус «окна» с фотографией под курсором
// Точка на фото (доли ширины/высоты кадра), под которой стоит рука — к ней привязан шар с городом
const HAND = { x: 0.034, y: 0.37 };

// Портрет из частиц. Под точками лежит чёрно-белое фото: у курсора точки расходятся и фото проявляется.
export default function PortraitParticles({ onLayout }) {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const cx = cv.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0,
      alive = true,
      visible = true,
      img = null;
    let W = 0,
      H = 0,
      dpr = 1;
    let N = 0,
      px,
      py,
      vx,
      vy,
      tx,
      ty,
      rad,
      ang,
      rel,
      ph,
      sz,
      bucketStart;
    let mx = -9999,
      my = -9999;
    let sx = 0,
      sy = 0,
      sr = 0; // сглаженные положение и радиус «окна» с фото
    let t0 = performance.now(),
      last = t0;
    let cloud = { x: 0, y: 0 };
    let photo = null,
      brush = null,
      bx = null,
      fig = { left: 0, top: 0, w: 0, h: 0 };

    const build = () => {
      if (!img) return;
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.offsetWidth;
      H = cv.offsetHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mobile = W < 760;
      // Фигура крупная, обрезана на уровне бёдер и уходит за нижний край. Десктоп — слева от текста, мобильный — по центру.
      let figH = H * (mobile ? 0.62 : 0.8);
      let figW = img.width * (figH / img.height);
      const maxW = W * (mobile ? 1.02 : 0.6);
      if (figW > maxW) {
        figW = maxW;
        figH = img.height * (figW / img.width);
      }
      const centerX = mobile ? W * 0.5 : W * 0.46;
      const left = centerX - figW / 2;
      const top = mobile ? H * 0.12 : H - figH + H * 0.02;
      fig = { left, top, w: figW, h: figH };

      const fw = Math.max(2, Math.round(figW)),
        fh = Math.max(2, Math.round(figH));
      const oc = document.createElement("canvas");
      oc.width = fw;
      oc.height = fh;
      const oc2 = oc.getContext("2d", { willReadFrequently: true });
      oc2.drawImage(img, 0, 0, fw, fh);
      const imgData = oc2.getImageData(0, 0, fw, fh);
      const data = imgData.data;

      // Фото-слой: чёрно-белое, тёмный костюм подсвечен, чтобы фигура читалась (без ctx.filter — не везде работает в Safari)
      const ph2 = document.createElement("canvas");
      ph2.width = fw;
      ph2.height = fh;
      const pc = ph2.getContext("2d");
      const pd = pc.createImageData(fw, fh);
      for (let i = 0; i < data.length; i += 4) {
        const l =
          (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
        const v = 255 * Math.min(1, 0.04 + 0.6 * Math.pow(l, 0.99));
        pd.data[i] = pd.data[i + 1] = pd.data[i + 2] = v;
        pd.data[i + 3] = data[i + 3];
      }
      pc.putImageData(pd, 0, 0);
      photo = ph2;
      brush = document.createElement("canvas");
      brush.width = brush.height = RMAX * 2 * dpr;
      bx = brush.getContext("2d");
      bx.setTransform(dpr, 0, 0, dpr, 0, 0);

      N = Math.round(
        Math.min(
          mobile ? 12000 : 38000,
          Math.max(5000, (fw * fh) / (mobile ? 18 : 20)),
        ),
      );
      const pts = [];
      let tries = 0;
      while (pts.length < N && tries < N * 60) {
        tries++;
        const x = (Math.random() * fw) | 0,
          y = (Math.random() * fh) | 0;
        const i = (y * fw + x) * 4;
        const a = data[i + 3] / 255;
        if (a < 0.6) continue;
        const l =
          (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
        const e = 0.4 + 0.6 * Math.pow(l, 0.4);
        if (Math.random() > e) continue;
        const accent = Math.random() < 0.025;
        pts.push({
          x: left + x,
          y: top + y,
          e,
          b: accent ? 5 : Math.min(4, Math.floor(e * 5)),
        });
      }
      pts.sort((p, q) => p.b - q.b);
      N = pts.length;

      px = new Float32Array(N);
      py = new Float32Array(N);
      vx = new Float32Array(N);
      vy = new Float32Array(N);
      tx = new Float32Array(N);
      ty = new Float32Array(N);
      rad = new Float32Array(N);
      ang = new Float32Array(N);
      rel = new Float32Array(N);
      ph = new Float32Array(N);
      sz = new Float32Array(N);
      bucketStart = new Int32Array(7);

      cloud = { x: centerX, y: mobile ? H * 0.45 : H * 0.55 };
      const R = Math.min(W, H) * (mobile ? 0.55 : 0.5);
      const g = () =>
        (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
      pts.forEach((p, i) => {
        tx[i] = p.x;
        ty[i] = p.y;
        sz[i] = 0.85 + p.e * 1.0 + (p.b === 5 ? 0.3 : 0);
        rad[i] = R * (0.78 + g() * 0.28);
        ang[i] = -Math.PI * (0.05 + Math.random() * 1.1) + g() * 0.12;
        rel[i] = 0.55 + Math.random() * 1.5 + ((p.y - top) / figH) * 0.5;
        ph[i] = Math.random() * TAU;
        bucketStart[p.b + 1]++;
        if (reduce) {
          px[i] = p.x;
          py[i] = p.y;
          rel[i] = -1;
        }
      });
      for (let b = 1; b < 7; b++) bucketStart[b] += bucketStart[b - 1];
      t0 = performance.now();
      last = t0;
      // Сообщаем Hero, где рука — туда ставим шар с городом
      onLayout?.({ mobile, x: left + figW * HAND.x, y: top + figH * HAND.y });
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!visible || !N) return;
      const dt = Math.min(2.5, (now - last) / 16.667);
      last = now;
      const t = (now - t0) / 1000;
      cx.clearRect(0, 0, W, H);
      const rR = Math.min(W, 1000) * 0.11 + 40; // радиус влияния курсора на точки

      // «Окно» с фото плавно следует за курсором и раскрывается/схлопывается
      const on = mx > -9000;
      if (on) {
        if (sr < 4) {
          sx = mx;
          sy = my;
        }
        sx += (mx - sx) * 0.18 * dt;
        sy += (my - sy) * 0.18 * dt;
      }
      sr += ((on ? RMAX * 0.82 : 0) - sr) * 0.09 * dt;
      if (sr > 2 && photo) {
        bx.globalCompositeOperation = "source-over";
        bx.clearRect(0, 0, RMAX * 2, RMAX * 2);
        bx.drawImage(
          photo,
          fig.left - (sx - RMAX),
          fig.top - (sy - RMAX),
          fig.w,
          fig.h,
        );
        bx.globalCompositeOperation = "destination-in";
        const gr = bx.createRadialGradient(RMAX, RMAX, 0, RMAX, RMAX, sr);
        gr.addColorStop(0, "rgba(0,0,0,.95)");
        gr.addColorStop(0.4, "rgba(0,0,0,.78)");
        gr.addColorStop(0.75, "rgba(0,0,0,.3)");
        gr.addColorStop(1, "rgba(0,0,0,0)");
        bx.fillStyle = gr;
        bx.fillRect(0, 0, RMAX * 2, RMAX * 2);
        cx.drawImage(brush, sx - RMAX, sy - RMAX, RMAX * 2, RMAX * 2);
      }

      for (let i = 0; i < N; i++) {
        if (t < rel[i]) {
          const a = ang[i] + t * 0.05;
          px[i] = cloud.x + Math.cos(a) * rad[i] * 1.1;
          py[i] = cloud.y + Math.sin(a) * rad[i] * 0.95;
          vx[i] = vy[i] = 0;
          continue;
        }
        vx[i] += (tx[i] - px[i]) * 0.014 * dt;
        vy[i] += (ty[i] - py[i]) * 0.014 * dt;
        const dx = px[i] - mx,
          dy = py[i] - my,
          d2 = dx * dx + dy * dy;
        if (d2 < rR * rR) {
          const d = Math.sqrt(d2) || 1,
            f = 1 - d / rR;
          vx[i] += (dx / d) * f * f * 5.5 * dt;
          vy[i] += (dy / d) * f * f * 5.5 * dt;
        }
        const damp = Math.pow(0.9, dt);
        vx[i] *= damp;
        vy[i] *= damp;
        px[i] += vx[i] * dt;
        py[i] += vy[i] * dt;
      }

      const settle = Math.min(1, Math.max(0, (t - 3) / 1.5));
      for (let b = 0; b < 6; b++) {
        const s = bucketStart[b],
          e = bucketStart[b + 1];
        if (s === e) continue;
        cx.fillStyle = b === 5 ? `rgba(${ACC},.9)` : `rgba(${FG},${ALPHAS[b]})`;
        cx.beginPath();
        for (let i = s; i < e; i++) {
          const j = settle * 0.4;
          const x = px[i] + Math.sin(t * 1.3 + ph[i]) * j;
          const y = py[i] + Math.cos(t * 1.1 + ph[i] * 1.7) * j;
          const r = sz[i] * 0.5;
          cx.moveTo(x + r, y);
          cx.arc(x, y, r, 0, TAU);
        }
        cx.fill();
      }
    };

    const move = (e) => {
      const b = cv.getBoundingClientRect();
      mx = e.clientX - b.left;
      my = e.clientY - b.top;
    };
    const leave = () => {
      mx = my = -9999;
    };
    const host = cv.parentElement;
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    let rt;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(build, 150);
    };
    addEventListener("resize", onResize);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      last = performance.now();
    });
    io.observe(cv);

    const im = new Image();
    im.onload = () => {
      if (!alive) return;
      img = im;
      build();
      raf = requestAnimationFrame(frame);
    };
    im.src = portraitUrl;

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      clearTimeout(rt);
      io.disconnect();
      removeEventListener("resize", onResize);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <canvas
      id="cv"
      ref={ref}
      role="img"
      aria-label="Портрет Валерии Новосёловой"
    />
  );
}
