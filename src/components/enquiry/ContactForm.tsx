import { useId, useState } from "react";
import type { FormEvent } from "react";
import { EnquiryActions } from "./EnquiryActions";

const inputClass =
  "mt-1 min-h-11 w-full rounded-control border border-edge bg-surface px-3 text-base text-ink";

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
    <div className="rounded-plate border border-line bg-surface p-6">
      <h3>Send an enquiry</h3>
      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
        <div>
          <label htmlFor={nameId} className="block text-sm font-medium text-ink">
            Name
          </label>
          <input
            id={nameId}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={contactId} className="block text-sm font-medium text-ink">
            Phone or email
          </label>
          <input
            id={contactId}
            type="text"
            autoComplete="tel"
            value={contact}
            onChange={(event) => setContact(event.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={messageId} className="block text-sm font-medium text-ink">
            Message
          </label>
          <textarea
            id={messageId}
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            aria-invalid={error !== ""}
            aria-describedby={error ? errorId : undefined}
            className={`${inputClass} py-2`}
          />
          {error !== "" && (
            <p id={errorId} role="alert" className="mt-1 text-sm text-alert">
              {error}
            </p>
          )}
        </div>
        <button
          type="submit"
          className="inline-flex min-h-11 items-center rounded-control bg-rust px-5 text-ui font-medium text-surface transition-colors duration-150 hover:bg-rust-dark"
        >
          Prepare enquiry
        </button>
      </form>

      {!preparedMessage && (
        <p className="mt-4 text-sm text-muted">
          WhatsApp or your email opens with this message written out. Nothing is sent until you
          send it yourself.
        </p>
      )}

      {preparedMessage && (
        <div className="mt-5 rounded-plate border border-line bg-cream p-4">
          <EnquiryActions kind="general" customerMessage={preparedMessage} />
        </div>
      )}
    </div>
  );
}
