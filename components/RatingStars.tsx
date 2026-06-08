"use client";

const STAR_PATH =
  "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z";

const SIZES = { sm: 16, md: 20, lg: 28 };

function StarShape({ size, solid }: { size: number; solid: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={solid ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={solid ? "text-amber-500" : "text-gray-300"}
    >
      <path d={STAR_PATH} />
    </svg>
  );
}

type Props = {
  value: number; // 0..5, admite decimales para mostrar promedios
  size?: "sm" | "md" | "lg";
  editable?: boolean;
  onChange?: (v: number) => void;
};

export default function RatingStars({
  value,
  size = "md",
  editable = false,
  onChange,
}: Props) {
  const px = SIZES[size];

  return (
    <div className="inline-flex gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => {
        const fraction = Math.max(0, Math.min(1, value - i));
        const star = (
          <span
            className="relative inline-block"
            style={{ width: px, height: px }}
          >
            <StarShape size={px} solid={false} />
            {fraction > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fraction * 100}%` }}
              >
                <StarShape size={px} solid />
              </span>
            )}
          </span>
        );

        return editable ? (
          <button
            key={i}
            type="button"
            onClick={() => onChange?.(i + 1)}
            className="cursor-pointer transition-transform hover:scale-110"
            aria-label={`${i + 1} estrella${i > 0 ? "s" : ""}`}
          >
            {star}
          </button>
        ) : (
          <span key={i}>{star}</span>
        );
      })}
    </div>
  );
}
