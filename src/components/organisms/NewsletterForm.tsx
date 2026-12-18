"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/atoms/Button";
import { TextLink } from "@/components/atoms/TextLink";
import { controlClasses, FormField, Select } from "@/components/molecules/FormField";
import { fieldErrors, HONEYPOT, newsletterSchema, type FormResult, type NewsletterInput } from "@/lib/forms";
import { site } from "@/lib/site";
import { useFormErrors } from "@/lib/useFormErrors";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Newsletter sign-up: email, the language of the editions (defaults to the page's) and explicit
 * consent. Same validation as /api/newsletter.
 */
export function NewsletterForm() {
  const t = useTranslations("forms");
  const locale = useLocale();
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  // Raw values; the schema decides what is valid.
  const read = (target: HTMLFormElement) => {
    const data = new FormData(target);
    return {
      email: String(data.get("email") ?? ""),
      language: String(data.get("language") ?? ""),
      consent: data.get("consent") === "on",
    };
  };
  const { errors, setErrors, onChange } = useFormErrors<NewsletterInput>((target) => {
    const parsed = newsletterSchema.safeParse(read(target));
    return parsed.success ? {} : fieldErrors(parsed.error);
  });
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const parsed = newsletterSchema.safeParse(read(event.currentTarget));
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...parsed.data, [HONEYPOT]: String(data.get(HONEYPOT) ?? "") }),
      });
      const result = (await response.json()) as FormResult;
      if (result.ok) return setStatus("sent");
      setFailure(result.error === "rate_limited" ? t("errorRate") : t("errorGeneric", { email: site.email }));
    } catch {
      setFailure(t("errorGeneric", { email: site.email }));
    }
    setStatus("error");
  }

  if (status === "sent") {
    return (
      <div role="status" data-testid="newsletter-form-sent" className="grid gap-3">
        <p className="type-h2">{t("subscribedTitle")}</p>
        <p className="type-lead text-muted">{t("subscribedText")}</p>
      </div>
    );
  }

  return (
    <form ref={form} noValidate data-testid="newsletter-form" onSubmit={submit} onChange={onChange} className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <FormField id={`${id}-email`} label={t("email")} error={errors.email ? t(`errors.${errors.email}`) : undefined} data-testid="newsletter-form-email">
          {(describedBy) => (
            <input
              id={`${id}-email`}
              name="email"
              data-testid="newsletter-form-email-input"
              type="email"
              autoComplete="email"
              inputMode="email"
              className={controlClasses}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describedBy}
            />
          )}
        </FormField>
        <FormField id={`${id}-language`} label={t("language")} data-testid="newsletter-form-language">
          {() => (
            <Select id={`${id}-language`} name="language" defaultValue={locale} data-testid="newsletter-form-language-input">
              <option value="en">English</option>
              <option value="es">Español</option>
            </Select>
          )}
        </FormField>
      </div>

      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-${HONEYPOT}`}>Website</label>
        <input id={`${id}-${HONEYPOT}`} name={HONEYPOT} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-2">
        <label className="flex items-start gap-3 type-body">
          <input
            name="consent"
            data-testid="newsletter-form-consent-input"
            type="checkbox"
            className="mt-1.5 size-4 shrink-0 accent-[var(--s-accent)]"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
          />
          <span>
            {t("consentNewsletter")} <TextLink href="/resources/policies">{t("policiesLink")}</TextLink>
          </span>
        </label>
        {errors.consent && (
          <p id={`${id}-consent-error`} data-testid="newsletter-form-consent-error" className="type-small">
            {t(`errors.${errors.consent}`)}
          </p>
        )}
      </div>

      <div aria-live="polite" className="grid gap-4">
        {status === "error" && (
          <p data-testid="newsletter-form-failure" className="type-body">
            {failure}
          </p>
        )}
        <div>
          <Button type="submit" disabled={status === "sending"} arrow data-testid="newsletter-form-submit">
            {status === "sending" ? t("subscribing") : t("subscribe")}
          </Button>
        </div>
      </div>
    </form>
  );
}
