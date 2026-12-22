import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { budgets, contacts, lead, projectTypes } from "@/content";
import { trackLead } from "@/lib/analytics";
import { saveLead } from "@/lib/leads";
import { submitLead } from "@/lib/submit-lead";

const field =
  "flex h-11 w-full min-w-0 rounded-md border border-line bg-paper-elevated px-3.5 text-base text-ink outline-none focus-visible:border-brand focus-visible:shadow-[0_0_0_3px_rgba(255,196,0,0.35)]";

export function LeadForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [busy, setBusy] = useState(false);
  const [submitError, setSubmitError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = lead.errors.name;
    if (contact.trim().length < 3) next.contact = lead.errors.contact;
    if (!projectType) next.project = lead.errors.project;
    if (!budget) next.budget = lead.errors.budget;
    setErrors(next);
    setSubmitError("");
    if (Object.keys(next).length) return;

    const payload = {
      name: name.trim(),
      contact: contact.trim(),
      projectType,
      budget,
      comment: comment.trim(),
    };

    setBusy(true);
    try {
      await submitLead({ data: payload });
      saveLead(payload);
      trackLead();
      setStatus("success");
    } catch {
      setSubmitError(lead.fail);
    } finally {
      setBusy(false);
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-line bg-paper-elevated p-8" role="status">
        <div className="flex size-12 items-center justify-center rounded-md bg-brand-soft text-success">
          <Check className="size-6" />
        </div>
        <p className="mt-5 font-display text-2xl font-semibold text-ink">{lead.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-line bg-paper-elevated p-5 sm:p-7" noValidate>
      <div className="grid gap-2">
        <Label htmlFor="lead-name">{lead.fields.name.label}</Label>
        <Input id="lead-name" name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={lead.fields.name.placeholder} autoComplete="name" />
        {errors.name ? <p className="text-sm text-danger">{errors.name}</p> : null}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="lead-contact">{lead.fields.contact.label}</Label>
        <Input id="lead-contact" name="contact" value={contact} onChange={(e) => setContact(e.target.value)} placeholder={lead.fields.contact.placeholder} autoComplete="tel" />
        {errors.contact ? <p className="text-sm text-danger">{errors.contact}</p> : null}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="lead-type">{lead.fields.project.label}</Label>
          <select id="lead-type" name="projectType" autoComplete="off" className={field} value={projectType} onChange={(e) => setProjectType(e.target.value)}>
            <option value="">Выберите</option>
            {projectTypes.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          {errors.project ? <p className="text-sm text-danger">{errors.project}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="lead-budget">{lead.fields.budget.label}</Label>
          <select id="lead-budget" name="budget" autoComplete="off" className={field} value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="">Выберите</option>
            {budgets.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          {errors.budget ? <p className="text-sm text-danger">{errors.budget}</p> : null}
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="lead-comment">{lead.fields.comment.label}</Label>
        <Textarea id="lead-comment" name="comment" autoComplete="off" value={comment} onChange={(e) => setComment(e.target.value)} placeholder={lead.fields.comment.placeholder} rows={4} />
      </div>
      {submitError ? (
        <p className="text-sm text-danger" role="alert">
          {submitError}{" "}
          <a className="underline" href={contacts.telegram.href} target="_blank" rel="noreferrer">
            {contacts.telegram.text}
          </a>
        </p>
      ) : null}
      <Button type="submit" size="lg" disabled={busy}>
        {busy ? lead.sending : lead.submit}
      </Button>
      <p className="text-[13px] leading-relaxed text-ink-subtle">
        Нажимая кнопку, вы соглашаетесь с{" "}
        <Link to="/privacy" className="underline hover:text-ink">
          Политикой конфиденциальности
        </Link>{" "}
        и{" "}
        <Link to="/terms" className="underline hover:text-ink">
          Условиями использования
        </Link>
        .
      </p>
    </form>
  );
}
