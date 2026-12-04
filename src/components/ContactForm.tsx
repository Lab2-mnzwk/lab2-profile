"use client";

import { useEffect, useRef, useState } from "react";

export default function ContactForm() {
  const startedAt = useRef(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          website,
          startedAt: startedAt.current,
        }),
      });
      const data: { ok?: boolean } = await response.json();
      setStatus(response.ok && data.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  const fieldClassName =
    "w-full rounded-md border border-line bg-surface px-3 py-2 text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/40";

  return (
    <div className="space-y-4">
      {status === "success" ? (
        <p className="text-xs sm:text-sm text-ink-muted">
          送信しました。内容を確認して、折り返しご連絡します。
        </p>
      ) : (
        <form className="space-y-4" onSubmit={onSubmit}>
          <div>
            <label htmlFor="contact-name" className="block text-sm text-ink-body mb-1">
              お名前（呼び名でも構いません）
            </label>
            <input
              id="contact-name"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={fieldClassName}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm text-ink-body mb-1">
              返信先のメールアドレス
            </label>
            <input
              id="contact-email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={fieldClassName}
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm text-ink-body mb-1">
              お問い合わせ内容
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              maxLength={4000}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className={fieldClassName}
            />
          </div>
          <input
            name="website"
            aria-hidden="true"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-canvas hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {status === "sending" ? "送信中…" : "送信する"}
          </button>
          {status === "error" ? (
            <p className="text-xs sm:text-sm text-ink-muted">
              送信できませんでした。お手数ですが contact@lab-2.jp へ直接お送りください。
            </p>
          ) : null}
        </form>
      )}
      <p className="text-xs sm:text-sm text-ink-muted">
        いただいた内容は、お問い合わせへの返信のためにのみ使い、第三者には提供しません。
      </p>
    </div>
  );
}
