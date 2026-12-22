export type LeadPayload = {
  name: string;
  contact: string;
  projectType: string;
  budget: string;
  comment: string;
};

export class LeadDeliveryError extends Error {
  constructor(message = "lead-delivery") {
    super(message);
    this.name = "LeadDeliveryError";
  }
}

function telegramConfig(env: NodeJS.ProcessEnv = process.env) {
  const token = env.TELEGRAM_BOT_TOKEN?.trim() ?? "";
  const chatId = (env.TELEGRAM_CHAT_ID || env.ADMIN_TELEGRAM_ID || "").trim();
  return { token, chatId };
}

export function formatLeadMessage(data: LeadPayload): string {
  return [
    "Новая заявка с Unibrix.ai",
    "",
    `Имя: ${data.name}`,
    `Контакт: ${data.contact}`,
    `Тип: ${data.projectType}`,
    `Бюджет: ${data.budget}`,
    data.comment ? `Комментарий: ${data.comment}` : "Комментарий: —",
  ].join("\n");
}

export async function deliverLead(
  data: LeadPayload,
  options: {
    env?: NodeJS.ProcessEnv;
    fetchImpl?: typeof fetch;
  } = {},
): Promise<void> {
  const { token, chatId } = telegramConfig(options.env);
  if (!token || !chatId) {
    console.error("[lead] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set");
    throw new LeadDeliveryError();
  }

  const fetchImpl = options.fetchImpl ?? fetch;
  const res = await fetchImpl(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: formatLeadMessage(data),
      disable_web_page_preview: true,
    }),
  });

  const raw = await res.text().catch(() => "");
  let telegramOk = false;
  try {
    telegramOk = Boolean(JSON.parse(raw)?.ok);
  } catch {
    telegramOk = false;
  }

  if (!res.ok || !telegramOk) {
    console.error("[lead] telegram send failed", res.status, raw.slice(0, 200));
    throw new LeadDeliveryError();
  }
}
