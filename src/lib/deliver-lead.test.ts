import assert from "node:assert/strict";
import { test } from "node:test";
import { deliverLead, LeadDeliveryError } from "./deliver-lead.ts";

const payload = {
  name: "Анна",
  contact: "+7 700 000 00 00",
  projectType: "Сайт",
  budget: "до 100 тыс ₸",
  comment: "",
};

test("missing Telegram config is a delivery error, not a fake success", async () => {
  await assert.rejects(
    () => deliverLead(payload, { env: {} }),
    (err: unknown) => err instanceof LeadDeliveryError,
  );
});

test("Telegram HTTP or API failure is a delivery error", async () => {
  await assert.rejects(
    () =>
      deliverLead(payload, {
        env: { TELEGRAM_BOT_TOKEN: "token", TELEGRAM_CHAT_ID: "1" },
        fetchImpl: async () =>
          new Response(JSON.stringify({ ok: false, description: "fail" }), {
            status: 200,
          }),
      }),
    (err: unknown) => err instanceof LeadDeliveryError,
  );
});

test("successful Telegram delivery resolves", async () => {
  await deliverLead(payload, {
    env: { TELEGRAM_BOT_TOKEN: "token", ADMIN_TELEGRAM_ID: "1" },
    fetchImpl: async () =>
      new Response(JSON.stringify({ ok: true }), { status: 200 }),
  });
});
