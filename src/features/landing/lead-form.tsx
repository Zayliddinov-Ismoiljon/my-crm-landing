"use client";

import { useState, type FormEvent } from "react";
import Icon from "@/components/icon";
import { trackLead } from "@/lib/track-lead";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Status = "idle" | "sending" | "success" | "error" | "rateLimited";

// Backend (markaz-crm) ochiq endpointi: bazaga yozadi va ariza botining guruhiga yuboradi
const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8001/api/v1/").replace(/\/?$/, "/");
const ENDPOINT = `${API_URL}public/demo-requests`;

// "901234567" -> "90 123 45 67"
const formatPhone = (digits: string) =>
  [digits.slice(0, 2), digits.slice(2, 5), digits.slice(5, 7), digits.slice(7, 9)].filter(Boolean).join(" ");

const normalizePhone = (raw: string) => {
  let digits = raw.replace(/\D/g, "");
  if (digits.length > 9 && digits.startsWith("998")) digits = digits.slice(3);
  return digits.slice(0, 9);
};

const inputClass =
  "h-12 w-full rounded-xl bg-line/[0.04] px-4 text-[15px] text-fg ring-1 ring-line/10 transition placeholder:text-subtle focus:bg-line/[0.06] focus:ring-2 focus:ring-brand-400 focus:outline-none aria-[invalid=true]:ring-rose-400/70";

const LeadForm = ({ locale, t }: { locale: Locale; t: Dictionary["cta"]["form"] }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [center, setCenter] = useState("");
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean }>({});
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = { name: name.trim().length < 3, phone: phone.length !== 9 };
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.phone) return;

    setStatus("sending");
    const honeypot = new FormData(e.currentTarget).get("website");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json", "Accept-Language": locale },
        body: JSON.stringify({
          full_name: name.trim(),
          phone: `+998${phone}`,
          center_name: center.trim() || null,
          website: honeypot || null,
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (res.status === 429) {
        setStatus("rateLimited");
        return;
      }
      if (res.status === 422) {
        const data = (await res.json().catch(() => null)) as { errors?: Record<string, unknown> } | null;
        const fields = data?.errors ?? {};
        if ("full_name" in fields || "phone" in fields) {
          setErrors({ name: "full_name" in fields, phone: "phone" in fields });
          setStatus("idle");
          return;
        }
      }
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      trackLead();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-center justify-center text-center">
        <span className="grid size-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30">
          <Icon name="check" className="size-8" strokeWidth={2.4} />
        </span>
        <p className="mt-6 text-2xl font-semibold text-fg">{t.successTitle}</p>
        <p className="mt-2 text-mute">{t.successText}</p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setName("");
            setPhone("");
            setCenter("");
          }}
          className="btn-ghost mt-8 h-11 px-5 text-sm"
        >
          {t.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <p className="text-xl font-semibold text-fg">{t.title}</p>

      <div>
        <label htmlFor="lead-name" className="mb-2 block text-sm font-medium text-body">
          {t.name}
        </label>
        <input
          id="lead-name"
          name="name"
          autoComplete="name"
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.namePlaceholder}
          aria-invalid={errors.name || undefined}
          aria-describedby={errors.name ? "lead-name-error" : undefined}
          className={inputClass}
        />
        {errors.name && (
          <p id="lead-name-error" className="mt-1.5 text-sm text-rose-300">
            {t.nameError}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="lead-phone" className="mb-2 block text-sm font-medium text-body">
          {t.phone}
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[15px] text-body">+998</span>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            value={formatPhone(phone)}
            onChange={(e) => setPhone(normalizePhone(e.target.value))}
            placeholder="90 123 45 67"
            aria-invalid={errors.phone || undefined}
            aria-describedby={errors.phone ? "lead-phone-error" : undefined}
            className={`${inputClass} pl-[3.6rem] tabular-nums`}
          />
        </div>
        {errors.phone && (
          <p id="lead-phone-error" className="mt-1.5 text-sm text-rose-300">
            {t.phoneError}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="lead-center" className="mb-2 block text-sm font-medium text-body">
          {t.center} <span className="font-normal text-subtle">({t.optional})</span>
        </label>
        <input
          id="lead-center"
          name="center"
          autoComplete="organization"
          maxLength={150}
          value={center}
          onChange={(e) => setCenter(e.target.value)}
          placeholder={t.centerPlaceholder}
          className={inputClass}
        />
      </div>

      {/* Botlar uchun tuzoq maydon — odamlarga ko'rinmaydi */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      {(status === "error" || status === "rateLimited") && (
        <p role="alert" className="rounded-xl bg-rose-500/10 px-4 py-3 text-sm text-rose-200 ring-1 ring-rose-400/25">
          {status === "rateLimited" ? t.rateLimited : t.error}
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn-primary h-13 w-full text-base disabled:cursor-wait disabled:opacity-70">
        {status === "sending" ? t.sending : t.submit}
        {status !== "sending" && <Icon name="arrow" className="size-4.5" strokeWidth={2.2} />}
      </button>

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-subtle">
        <Icon name="shield" className="size-3.5" />
        {t.privacy}
      </p>
    </form>
  );
};

export default LeadForm;
