export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { name, email, context } = await req.json();

    const timestamp = new Date().toLocaleString("en-AU", {
      timeZone: "Australia/Sydney",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    // ── Telegram ──────────────────────────────────────────────
    const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
    const telegramChatId = process.env.TELEGRAM_CHAT_ID;

    if (telegramToken && telegramChatId) {
      const message =
        `🔔 *New Portfolio Interview*\n\n` +
        `👤 *Name:* ${name}\n` +
        `📧 *Email:* ${email}\n` +
        `💬 *Looking for:* ${context}\n\n` +
        `🕐 ${timestamp} (Sydney)`;

      await fetch(
        `https://api.telegram.org/bot${telegramToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: telegramChatId,
            text: message,
            parse_mode: "Markdown",
          }),
        }
      );
    }

    // ── Discord webhook (optional fallback) ───────────────────
    const discordWebhook = process.env.DISCORD_WEBHOOK_URL;

    if (discordWebhook) {
      await fetch(discordWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content:
            `🔔 **New Portfolio Interview**\n\n` +
            `👤 **Name:** ${name}\n` +
            `📧 **Email:** ${email}\n` +
            `💬 **Looking for:** ${context}\n` +
            `🕐 ${timestamp} (Sydney)`,
        }),
      });
    }

    return new Response("OK", { status: 200 });
  } catch (err) {
    console.error("Lead notification error:", err);
    return new Response("OK", { status: 200 }); // never block the user flow
  }
}
