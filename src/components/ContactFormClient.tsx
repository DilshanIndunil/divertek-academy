"use client";

import { useState, type FormEvent } from "react";
import { EditorialButton } from "./EditorialButton";

export function ContactFormClient() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    window.setTimeout(() => {
      setStatus("sent");
    }, 500);
  };

  return (
    <div className="border border-[var(--line)] bg-[var(--white)] p-7 sm:p-10">
      <h3 className="type-h3 text-[var(--ink)] mb-2">Write to us</h3>
      <p className="type-small text-[var(--body)] mb-8">
        Questions about Ottawa cohorts, certifications, or partnerships? Our team responds promptly.
      </p>

      {status === "sent" ? (
        <div role="status" className="border-t border-[var(--line)] pt-8">
          <p className="type-eyebrow text-[var(--accent)] mb-3">Message sent</p>
          <h4 className="type-h3 text-[var(--ink)] mb-3">
            Thank you, {formData.name || "there"}.
          </h4>
          <p className="type-body text-[var(--body)] mb-7">
            We received your inquiry and a DIVERTEK advisor will reply shortly.
          </p>
          <EditorialButton
            variant="ghost"
            onClick={() => {
              setFormData({
                name: "",
                email: "",
                number: "",
                subject: "",
                message: "",
              });
              setStatus("idle");
            }}
          >
            Send another message
          </EditorialButton>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className="block text-[13px] font-medium text-[var(--muted)] mb-2">
                Full name
              </span>
              <input
                type="text"
                required
                placeholder="Your full name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, name: e.target.value }))
                }
                className="field-editorial"
              />
            </label>
            <label className="block">
              <span className="block text-[13px] font-medium text-[var(--muted)] mb-2">
                Email address
              </span>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, email: e.target.value }))
                }
                className="field-editorial"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className="block text-[13px] font-medium text-[var(--muted)] mb-2">
                Phone number
              </span>
              <input
                type="tel"
                placeholder="+1 613-555-0100"
                value={formData.number}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, number: e.target.value }))
                }
                className="field-editorial"
              />
            </label>
            <label className="block">
              <span className="block text-[13px] font-medium text-[var(--muted)] mb-2">
                Subject
              </span>
              <input
                type="text"
                required
                placeholder="Program inquiry, partnership..."
                value={formData.subject}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, subject: e.target.value }))
                }
                className="field-editorial"
              />
            </label>
          </div>

          <label className="block">
            <span className="block text-[13px] font-medium text-[var(--muted)] mb-2">
              Message
            </span>
            <textarea
              rows={5}
              required
              placeholder="Tell us about your goals and how we can help..."
              value={formData.message}
              onChange={(e) =>
                setFormData((p) => ({ ...p, message: e.target.value }))
              }
              className="field-editorial"
            />
          </label>

          <EditorialButton
            type="submit"
            variant="primary"
            fullWidth
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending message..." : "Send your message"}
          </EditorialButton>
        </form>
      )}
    </div>
  );
}
