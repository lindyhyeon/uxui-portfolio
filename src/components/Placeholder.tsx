import "./Placeholder.css";

type Props = {
  label: string;
  /** Accessible name; omit when the placeholder is purely decorative. */
  alt?: string;
  className?: string;
};

/** Neutral stand-in shown until a real image path is added. */
export function Placeholder({ label, alt, className = "" }: Props) {
  return (
    <div
      className={`placeholder ${className}`}
      {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
    >
      <span className="placeholder__label" aria-hidden="true">
        {label}
      </span>
    </div>
  );
}
