"use client";

import { useRef, useState } from "react";
import { budgetsINR, budgetsUSD, serviceOptions } from "@/lib/content";
import { site } from "@/lib/site";

type Field = "name" | "email" | "phone" | "company" | "service" | "budget" | "budgetUsd" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "success" | "error";

const ENDPOINT = "/api/contact.php";
const ORDER: Field[] = ["name", "email", "phone", "company", "service", "budget", "budgetUsd", "message"];

function validate(data: FormData): Errors {
  const e: Errors = {};
  const v = (k: string) => String(data.get(k) ?? "").trim();
  if (!v("name")) e.name = "Enter your name.";
  else if (v("name").length > 100) e.name = "Keep your name under 100 characters.";
  if (!v("email")) e.email = "Enter your work email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) e.email = "Enter an email address like name@company.com.";
  if (v("phone") && !/^[+()\d\s-]{7,20}$/.test(v("phone"))) e.phone = "Enter a phone number with digits only, or leave it empty.";
  if (!v("company")) e.company = "Enter your company name, or your own name if it's just you.";
  if (!v("service")) e.service = "Choose what you need. Pick “Not sure yet” if you're still deciding.";
  if (v("message").length < 10) e.message = "Tell us a little about the project, at least a sentence.";
  else if (v("message").length > 5000) e.message = "Keep the message under 5,000 characters.";
  return e;
}

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [budget, setBudget] = useState("");
  const [firstName, setFirstName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  function focusFirst(errs: Errors) {
    const first = ORDER.find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === "sending") return;
    const data = new FormData(ev.currentTarget);
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      focusFirst(errs);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; errors?: Errors } | null;
      if (res.ok && json?.ok) {
        setFirstName(String(data.get("name")).trim().split(/\s+/)[0]);
        setStatus("success");
        requestAnimationFrame(() => resultRef.current?.focus());
        return;
      }
      if (res.status === 422 && json?.errors) {
        setErrors(json.errors);
        setStatus("idle");
        focusFirst(json.errors);
        return;
      }
      throw new Error("send failed");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="rounded-[var(--radius-media)] bg-paper p-8 outline-none md:p-10">
        <p className="font-display text-2xl font-semibold text-ink">
          Thanks, {firstName}. We&apos;ll reply by the end of the next working day.
        </p>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2" aria-describedby="form-note">
      <p id="form-note" className="sr-only">
        Fields marked optional can be left empty.
      </p>

      <Input name="name" label="Name" autoComplete="name" error={errors.name} />
      <Input name="email" label="Work email" type="email" autoComplete="email" error={errors.email} />
      <Input name="phone" label="Phone" optional type="tel" autoComplete="tel" error={errors.phone} />
      <Input name="company" label="Company" autoComplete="organization" error={errors.company} />

      <Select name="service" label="What you need" options={serviceOptions} defaultValue={defaultService} error={errors.service} />
      <Select
        name="budget"
        label="Budget"
        optional
        options={budgetsINR}
        value={budget}
        onChange={setBudget}
        error={errors.budget}
      />
      {budget === "Outside India" && (
        <div className="sm:col-start-2">
          <Select name="budgetUsd" label="Budget in US dollars" optional options={budgetsUSD} error={errors.budgetUsd} />
        </div>
      )}

      <div className="sm:col-span-2">
        <Label htmlFor="f-message">Message</Label>
        <textarea
          id="f-message"
          name="message"
          rows={6}
          aria-invalid={!!errors.message || undefined}
          aria-describedby={errors.message ? "f-message-error" : undefined}
          className={`${controlCls(!!errors.message)} min-h-40 resize-y py-3`}
        />
        <ErrorText id="f-message-error" text={errors.message} />
      </div>

      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="f-website">Leave this empty</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={sending}
          aria-disabled={sending}
          className="inline-flex h-13 min-w-44 items-center justify-center gap-3 rounded-[var(--radius-control)] bg-blue px-7 font-medium text-white transition-colors hover:bg-blue-deep disabled:cursor-progress disabled:bg-blue-deep"
        >
          {sending && (
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
              <path d="M14.5 8A6.5 6.5 0 0 0 8 1.5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          )}
          {sending ? "Sending…" : "Send message"}
        </button>
        <div aria-live="assertive" className="min-h-6">
          {status === "error" && (
            <p className="text-error">
              That didn&apos;t go through. Try again, or write to{" "}
              <a className="font-medium underline underline-offset-2" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              .
            </p>
          )}
        </div>
      </div>
      <p className="text-[0.9375rem] sm:col-span-2">
        We use these details only to reply to you.{" "}
        <a href="/privacy/" className="link">
          How we handle them
        </a>
      </p>
    </form>
  );
}

function controlCls(invalid: boolean) {
  return `block w-full rounded-[var(--radius-control)] border bg-paper px-4 text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 ${
    invalid ? "border-error" : "border-field hover:border-slate"
  }`;
}

function Label({ htmlFor, children, optional }: { htmlFor: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block font-medium text-ink">
      {children}
      {optional && <span className="font-normal text-slate"> (optional)</span>}
    </label>
  );
}

function ErrorText({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-2 text-[0.9375rem] text-error">
      {text}
    </p>
  );
}

function Input({
  name,
  label,
  type = "text",
  optional,
  autoComplete,
  error,
}: {
  name: Field;
  label: string;
  type?: string;
  optional?: boolean;
  autoComplete?: string;
  error?: string;
}) {
  const id = `f-${name}`;
  return (
    <div>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={!!error || undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${controlCls(!!error)} h-12`}
      />
      <ErrorText id={`${id}-error`} text={error} />
    </div>
  );
}

function Select({
  name,
  label,
  options,
  optional,
  error,
  value,
  onChange,
  defaultValue = "",
}: {
  name: Field;
  label: string;
  options: string[];
  optional?: boolean;
  error?: string;
  value?: string;
  onChange?: (v: string) => void;
  defaultValue?: string;
}) {
  const id = `f-${name}`;
  const controlled = value !== undefined ? { value, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => onChange?.(e.target.value) } : { defaultValue };
  return (
    <div>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <div className="relative">
        <select
          id={id}
          name={name}
          {...controlled}
          aria-invalid={!!error || undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${controlCls(!!error)} h-12 appearance-none pr-10`}
        >
          <option value="">{optional ? "Choose if you like" : "Choose one"}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate" width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
          <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
      <ErrorText id={`${id}-error`} text={error} />
    </div>
  );
}
