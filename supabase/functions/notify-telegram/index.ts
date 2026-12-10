const esc = (s: string) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

Deno.serve(async (req) => {
  if (req.headers.get("x-webhook-secret") !== Deno.env.get("WEBHOOK_SECRET")) {
    return new Response("forbidden", { status: 403 });
  }

  const payload = await req.json();
  const r = payload.record;
  if (!r) return new Response("no record", { status: 400 });

  const text =
    `🔔 <b>Новая заявка</b>\n\n` +
    `<b>Имя:</b> ${esc(r.name)}\n` +
    `<b>Контакт:</b> ${esc(r.contact)}\n` +
    `<b>Задача:</b> ${esc(r.task)}\n\n` +
    `🕒 ${new Date(r.created_at).toLocaleString("ru-RU", { timeZone: "Europe/Amsterdam" })}`;

  const res = await fetch(
    `https://api.telegram.org/bot${Deno.env.get("TELEGRAM_BOT_TOKEN")}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: Deno.env.get("TELEGRAM_CHAT_ID"),
        text,
        parse_mode: "HTML",
      }),
    },
  );

  if (!res.ok) {
    console.error(await res.text());
    return new Response("telegram error", { status: 502 });
  }
  return new Response("ok");
});