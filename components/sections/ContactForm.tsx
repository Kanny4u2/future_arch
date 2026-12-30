"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { SendIcon } from "@/components/icons/ui";
import { useSite } from "@/components/layout/SiteContent";

/** Opens the visitor's email app with the message ready to send. */
export default function ContactForm({ email }: { email: string }) {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState("");
  const topicRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  // labels and topics are edited under FutureARCH → Other pages → Site-wide → Contact form
  const { contactForm: t } = useSite();
  const topics = useMemo(() => t.topics.filter((x) => x.label), [t.topics]);

  // links like /contact?topic=summer-school&about=… choose the topic and start the message for the visitor
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    // ?topic=research picks the topic whose code is "research"
    const code = q.get("topic") ?? "";
    const match = code ? topics.find((x) => x.code === code) : undefined;
    if (match && topicRef.current) topicRef.current.value = match.label;
    const about = q.get("about");
    if (about && messageRef.current && !messageRef.current.value) messageRef.current.value = `About: ${about}\n\n`;
  }, [topics]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      f.get("message"),
      "",
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      f.get("organisation") ? `Organisation: ${f.get("organisation")}` : "",
      f.get("country") ? `Country: ${f.get("country")}` : "",
      f.get("phone") ? `Phone: ${f.get("phone")}` : "",
    ]
      .filter((l) => l !== "")
      .join("\n");
    const subject = `${f.get("topic")}: ${f.get("name")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(body);
    setSent(true);
  }

  return (
    <form className="cf" onSubmit={onSubmit}>
      <label className="cf-field">
        <span>{t.nameLabel}</span>
        <input name="name" type="text" placeholder={t.namePlaceholder} autoComplete="name" required />
      </label>
      <label className="cf-field">
        <span>{t.emailLabel}</span>
        <input name="email" type="email" placeholder={t.emailPlaceholder} autoComplete="email" required />
      </label>
      <label className="cf-field">
        <span>{t.organisationLabel}</span>
        <input name="organisation" type="text" placeholder={t.organisationPlaceholder} autoComplete="organization" />
      </label>
      <label className="cf-field">
        <span>{t.countryLabel}</span>
        <input name="country" type="text" placeholder={t.countryPlaceholder} autoComplete="country-name" />
      </label>
      <label className="cf-field cf-full">
        <span>{t.phoneLabel}</span>
        <input name="phone" type="tel" placeholder="+44…" autoComplete="tel" />
      </label>
      <label className="cf-field cf-full">
        <span>{t.topicLabel}</span>
        <select ref={topicRef} name="topic" defaultValue={topics[0]?.label}>
          {topics.map((x, i) => (
            <option key={x.label + i}>{x.label}</option>
          ))}
        </select>
      </label>
      <label className="cf-field cf-full">
        <span>{t.messageLabel}</span>
        <textarea
          ref={messageRef}
          name="message"
          rows={7}
          placeholder={t.messagePlaceholder}
          required
        />
      </label>
      <div className="cf-actions cf-full">
        <button type="submit" className="btn btn-primary">
          <SendIcon />
          {t.sendLabel}
        </button>
        <p className="cf-note">
          {`${t.note} `}
          <a href="/privacy">{t.privacyLabel}</a>.
        </p>
      </div>
      {sent && (
        <p className="cf-fallback cf-full" role="status">
          {"Nothing opened? Email us at "}
          <a href={`mailto:${email}`}>{email}</a>
          {" and paste your message."}
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(draft).then(() => setCopied(true));
            }}
          >
            {copied ? "Message copied" : "Copy message"}
          </button>
        </p>
      )}
    </form>
  );
}
