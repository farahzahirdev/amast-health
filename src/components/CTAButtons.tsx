import { PhoneIcon } from "@/components/Icons";
import { FORM_SECTION_ID, PHONE, PHONE_HREF } from "@/lib/constants";

export function QualifyButton({ label = "Find out if you Qualify", className = "" }: { label?: string; className?: string }) {
  return (
    <a href={`#${FORM_SECTION_ID}`} className={`btn btn-primary ${className}`.trim()}>
      {label}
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
      {short ? "Call" : `Call ${PHONE}`}
    </a>
  );
}
