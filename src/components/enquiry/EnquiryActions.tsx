import { Mail, MessageCircle } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { business } from "../../config/business";
import { copyText } from "../../lib/clipboard";
import {
  buildEmailSubject,
  buildEnquiryLinks,
  buildEnquiryText,
  buildGeneralEnquiryText,
} from "../../lib/enquiry";
import type { EnquiryLineItem } from "../../types";

type EnquiryActionsProps = { showCopy?: boolean; layout?: "inline" | "stacked" } & (
  | { kind: "general"; customerMessage?: string }
  | { kind: "product"; item: EnquiryLineItem }
  | { kind: "list"; items: EnquiryLineItem[]; customerMessage: string }
);

interface CopyResult {
  status: "copied" | "failed";
  /** The text that was copied, so a changed message clears the old result. */
  text: string;
}

const primaryClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-control bg-rust px-4 text-ui font-medium text-surface transition-colors duration-150 hover:bg-rust-dark";
const quietClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-edge bg-surface px-4 text-ui font-medium text-ink transition-colors duration-150 hover:border-ink";
const plainLinkClass =
  "inline-flex min-h-11 items-center text-ui font-medium text-navy underline underline-offset-2";

/** A new tab is announced, because the link leaves the page. */
const newTabHint = <span className="sr-only"> (opens in a new tab)</span>;

function messageTexts(props: EnquiryActionsProps) {
  switch (props.kind) {
    case "general":
      if (props.customerMessage?.trim()) {
        return {
          whatsappText: buildEnquiryText({
            items: [],
            channel: "whatsapp",
            customerMessage: props.customerMessage,
          }),
          emailText: buildEnquiryText({
            items: [],
            channel: "email",
            customerMessage: props.customerMessage,
          }),
        };
      }
      return {
        whatsappText: buildGeneralEnquiryText("whatsapp"),
        emailText: buildGeneralEnquiryText("email"),
      };
    case "product":
      return {
        whatsappText: buildEnquiryText({ items: [props.item], channel: "whatsapp" }),
        emailText: buildEnquiryText({ items: [props.item], channel: "email" }),
      };
    case "list":
      return {
        whatsappText: buildEnquiryText({
          items: props.items,
          channel: "whatsapp",
          customerMessage: props.customerMessage,
        }),
        emailText: buildEnquiryText({
          items: props.items,
          channel: "email",
          customerMessage: props.customerMessage,
        }),
      };
  }
}

export function EnquiryActions(props: EnquiryActionsProps) {
  const { showCopy = false, layout = "inline" } = props;
  const stacked = layout === "stacked";
  const widthClass = stacked ? "w-full" : "";
  const { whatsappText, emailText } = messageTexts(props);
  const subject = buildEmailSubject(business.name);
  const links = buildEnquiryLinks({
    whatsappNumber: business.whatsappNumber,
    email: business.email,
    subject,
    whatsappText,
    emailText,
  });
  const copySource = emailText;

  const [copyResult, setCopyResult] = useState<CopyResult | null>(null);
  const fallbackRef = useRef<HTMLTextAreaElement>(null);
  const fallbackId = useId();
  // The result belongs to the text it was made from, so it cannot outlive an edit.
  const copyStatus = copyResult?.text === copySource ? copyResult.status : null;

  useEffect(() => {
    if (copyStatus !== "failed") return;
    const area = fallbackRef.current;
    area?.focus();
    area?.select();
  }, [copyStatus]);

  const handleCopy = async () => {
    const copied = await copyText(copySource);
    setCopyResult({ status: copied ? "copied" : "failed", text: copySource });
  };

  const copyButton = (variant: "primary" | "quiet") => (
    <button
      type="button"
      onClick={handleCopy}
      className={`${variant === "primary" ? primaryClass : quietClass} ${widthClass}`}
    >
      Copy enquiry text
    </button>
  );

  const whatsappHref = links.whatsappUrl;
  const showWhatsAppNotice = whatsappHref === null && import.meta.env.DEV;

  const emailButton = (
    <a
      href={links.gmailUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${quietClass} ${widthClass}`}
    >
      <Mail aria-hidden="true" className="size-4" />
      Enquire by email
      {newTabHint}
    </a>
  );

  const mainActions = links.tooLong ? (
    <>
      <p>This enquiry is long. Copy it, then paste it into WhatsApp or your email.</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        {copyButton("primary")}
        {links.whatsappChatUrl && (
          <a
            href={links.whatsappChatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={plainLinkClass}
          >
            Open WhatsApp
            {newTabHint}
          </a>
        )}
        <a
          href={links.gmailBlankUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={plainLinkClass}
        >
          Open email
          {newTabHint}
        </a>
      </div>
    </>
  ) : (
    <>
      <div className={stacked ? "flex flex-col gap-2.5" : "flex flex-wrap gap-3"}>
        {whatsappHref !== null && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`${primaryClass} ${widthClass}`}
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            Enquire on WhatsApp
            {newTabHint}
          </a>
        )}
        {showWhatsAppNotice && (
          <button
            type="button"
            aria-disabled="true"
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-edge bg-tint px-4 text-ui font-medium text-muted ${widthClass}`}
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            Enquire on WhatsApp
          </button>
        )}
        {emailButton}
      </div>
      {showWhatsAppNotice && (
        <p className="mt-2 text-sm text-muted">WhatsApp number not confirmed yet</p>
      )}
      <p className="mt-3">
        <a href={links.mailtoUrl} className={plainLinkClass}>
          Open in your default email app instead
        </a>
      </p>
    </>
  );

  return (
    <div>
      {mainActions}

      {showCopy && !links.tooLong && <div className="mt-4">{copyButton("quiet")}</div>}

      <p role="status" className="mt-3 text-sm">
        {copyStatus === "copied" ? "Enquiry text copied" : ""}
      </p>
      {copyStatus === "failed" && (
        <div className="mt-3">
          <p className="text-sm">Copying was blocked. Select the text and copy it yourself.</p>
          <label htmlFor={fallbackId} className="mt-2 block text-sm font-medium">
            Enquiry text
          </label>
          <textarea
            id={fallbackId}
            ref={fallbackRef}
            readOnly
            rows={10}
            value={copySource}
            className="mt-1 w-full rounded-control border border-edge bg-surface px-3 py-2 text-sm"
          />
        </div>
      )}

      <p className="mt-4 text-sm text-muted">
        WhatsApp or your email opens with this message written out. Nothing is sent until you
        send it yourself.
      </p>
    </div>
  );
}
