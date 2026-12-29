"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { SendIcon } from "@/components/icons/ui";

const TOPICS = [
  "Collaboration enquiry",
  "I have a question",
  "Working together",
  "Research",
  "Policy",
  "Events",
  "Training",
  "UK International Summer School 2027",
  "Support Our Mission: funding and sponsorship",
  "Membership",
  "Speaking and events",
  "Other",
];

/** ?topic= values used by links across the site, mapped to a topic above. */
const TOPIC_PARAM: Record<string, string> = {
  "working-together": "Collaboration enquiry",
  research: "Research",
  policy: "Policy",
  events: "Events",
  training: "Training",
  "summer-school": "UK International Summer School 2027",
  support: "Support Our Mission: funding and sponsorship",
};

/** Opens the visitor's email app with the message ready to send. */
export default function ContactForm({ email }: { email: string }) {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState("");
  const topicRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // links like /contact?topic=summer-school&about=… choose the topic and start the message for the visitor
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = TOPIC_PARAM[q.get("topic") ?? ""];
    if (t && topicRef.current) topicRef.current.value = t;
    const about = q.get("about");
    if (about && messageRef.current && !messageRef.current.value) messageRef.current.value = `About: ${about}\n\n`;
  }, []);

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
        <span>Name</span>
        <input name="name" type="text" placeholder="Your name" autoComplete="name" required />
      </label>
      <label className="cf-field">
        <span>Email</span>
        <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
      </label>
      <label className="cf-field">
        <span>Organisation (for institutional enquiries)</span>
        <input
          name="organisation"
          type="text"
          placeholder="University, council, company…"
          autoComplete="organization"
        />
      </label>
      <label className="cf-field">
        <span>Country (optional)</span>
        <input name="country" type="text" placeholder="United Kingdom" autoComplete="country-name" />
      </label>
      <label className="cf-field cf-full">
        <span>Phone (optional)</span>
        <input name="phone" type="tel" placeholder="+44…" autoComplete="tel" />
      </label>
      <label className="cf-field cf-full">
        <span>What is it about?</span>
        <select ref={topicRef} name="topic" defaultValue={TOPICS[0]}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="cf-field cf-full">
        <span>Message</span>
        <textarea
          ref={messageRef}
          name="message"
          rows={7}
          placeholder="What challenge would you like to discuss?"
          required
        />
      </label>
      <div className="cf-actions cf-full">
        <button type="submit" className="btn btn-primary">
          <SendIcon />
          Send message
        </button>
        <p className="cf-note">
          {"This opens your email app with the message ready to send. See our "}
          <a href="/privacy">Privacy Notice</a>.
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
