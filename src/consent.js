// Хранение выбора по cookie. Сайт сам использует только необходимые данные;
// когда подключите аналитику (Яндекс.Метрика и т.п.) — запускайте её ТОЛЬКО после onAnalytics().
const KEY = "vn_cookie_consent";

const YEAR = 365 * 24 * 3600 * 1000;
export const getConsent = () => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    return v && Date.now() - new Date(v.ts).getTime() < YEAR ? v : null; // выбор действует 12 месяцев
  } catch {
    return null;
  }
};
export const saveConsent = (analytics) => {
  const v = {
    necessary: true,
    analytics: !!analytics,
    ts: new Date().toISOString(),
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(v));
  } catch {
    /* приватный режим */
  }
  dispatchEvent(new CustomEvent("cookie:saved", { detail: v }));
  return v;
};
export const hasAnalyticsConsent = () => !!getConsent()?.analytics;

// Пример подключения: onAnalytics(() => { /* сюда код счётчика Метрики */ })
export const onAnalytics = (fn) => {
  if (hasAnalyticsConsent()) fn();
  addEventListener("cookie:saved", (e) => e.detail.analytics && fn(), {
    once: true,
  });
};
