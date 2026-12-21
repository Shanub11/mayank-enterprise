import { useId, useState } from "react";
import type { FormEvent } from "react";
import { buttonClass } from "../ui/Button";
import { EnquiryActions } from "./EnquiryActions";

const fieldClass =
  "mt-1.5 w-full rounded-field border bg-surface px-3.5 text-base text-ink placeholder:text-muted";
const labelClass = "block text-meta font-semibold text-ink";
const noteClass = "mt-3 text-center text-meta text-muted lg:hidden"; // guardrail-allow: helper note sits centred under the button, as in the supplied contact design.

/** General contact form. Nothing is stored; the text becomes a drafted enquiry. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const nameId = useId();
  const contactId = useId();
  const messageId = useId();
  const errorId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (message.trim() === "") {
      setError("Enter your message before preparing the enquiry.");
      setPreparedMessage(null);
      return;
    }
    setError("");
    const lines: string[] = [];
    if (name.trim() !== "") lines.push(`Name: ${name.trim()}`);
    if (contact.trim() !== "") lines.push(`Contact: ${contact.trim()}`);
    lines.push(message.trim());
    setPreparedMessage(lines.join("\n"));
  };

  return (
    <div className="rounded-panel bg-surface p-5 text-ink sm:p-6">
      <h3 className="text-h3 text-ink">Send an enquiry</h3>
      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2">
          <div>
            <label htmlFor={nameId} className={labelClass}>
              Name
            </label>
            <input
              id={nameId}
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={`${fieldClass} h-11 border-control-border`}
            />
          </div>
          <div>
            <label htmlFor={contactId} className={labelClass}>
              Phone or email
            </label>
            <input
              id={contactId}
              type="text"
              autoComplete="tel"
              placeholder="Enter phone or email"
              value={contact}
              onChange={(event) => setContact(event.target.value)}
              className={`${fieldClass} h-11 border-control-border`}
            />
          </div>
        </div>
        <div>
          <label htmlFor={messageId} className={labelClass}>
            Message
          </label>
          <textarea
            id={messageId}
            rows={5}
            placeholder="Describe your requirements, specifications, and quantity"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            aria-invalid={error !== ""}
            aria-describedby={error ? errorId : undefined}
            className={`${fieldClass} min-h-32 resize-y py-2.5 ${
              error !== "" ? "border-error" : "border-control-border"
            }`}
          />
          {error !== "" && (
            <p id={errorId} role="alert" className="mt-1 text-meta text-error">
              {error}
            </p>
          )}
        </div>
        <button
          type="submit"
          className={buttonClass("accent", { shape: "soft", className: "w-full" })}
        >
          Prepare enquiry
        </button>
      </form>

      {!preparedMessage && (
        <p className={noteClass}>WhatsApp or your email opens with your message ready.</p>
      )}

      {preparedMessage && (
        <div className="mt-5 rounded-field border border-line bg-paper p-4">
          <EnquiryActions kind="general" customerMessage={preparedMessage} />
        </div>
      )}
    </div>
  );
}
