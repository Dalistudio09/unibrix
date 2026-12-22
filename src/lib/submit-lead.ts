import { createServerFn } from "@tanstack/react-start";
import { deliverLead, type LeadPayload } from "@/lib/deliver-lead";

export type { LeadPayload };

function clean(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export const submitLead = createServerFn({ method: "POST" })
  .validator((input: LeadPayload) => {
    const name = clean(input.name, 80);
    const contact = clean(input.contact, 80);
    const projectType = clean(input.projectType, 80);
    const budget = clean(input.budget, 40);
    const comment = clean(input.comment, 1000);
    if (name.length < 2) throw new Error("name");
    if (contact.length < 3) throw new Error("contact");
    if (projectType.length < 2) throw new Error("project");
    if (budget.length < 2) throw new Error("budget");
    return { name, contact, projectType, budget, comment };
  })
  .handler(async ({ data }) => {
    await deliverLead(data);
    return { ok: true, delivered: true };
  });
