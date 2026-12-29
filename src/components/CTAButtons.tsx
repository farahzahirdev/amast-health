import { PhoneIcon } from "@/components/Icons";
import { FORM_SECTION_ID, PHONE, PHONE_HREF } from "@/lib/constants";

/** `shortLabel` replaces the label on phones, where the header has no room for the full one. */
export function QualifyButton({
  label = "Find out if you Qualify",
  shortLabel,
  className = "",
  onClick,
}: {
  label?: string;
  shortLabel?: string;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={`#${FORM_SECTION_ID}`}
      className={`btn btn-primary ${className}`.trim()}
      aria-label={shortLabel ? label : undefined}
      onClick={onClick}
    >
      {shortLabel ? (
        <>
          <span className="only-wide">{label}</span>
          <span className="only-phone">{shortLabel}</span>
        </>
      ) : (
        label
      )}
    </a>
  );
}

export function CallButton({
  variant = "outline",
  className = "",
  short = false,
}: {
  variant?: "outline" | "light";
  className?: string;
  short?: boolean;
}) {
  return (
    <a href={PHONE_HREF} className={`btn btn-${variant} ${className}`.trim()} aria-label={`Call ${PHONE}`}>
      <PhoneIcon />
      <span className="btn-label">{short ? "Call" : `Call ${PHONE}`}</span>
    </a>
  );
}
