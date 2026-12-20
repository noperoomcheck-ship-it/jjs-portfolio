interface DraftingPlatePlaceholderProps {
  indexNumber: string;
  label: string;
  subLabel: string;
  variant: 'coming_folder' | 'forthcoming';
}

/**
 * Borderless dark architectural drafting plate placeholder (#221F20 surface + #FFFDDB ink).
 * Designed to stay crisp inside the #191718 dark showcase frame and light preview panes alike.
 */
export function DraftingPlatePlaceholder({
  indexNumber,
  label,
  subLabel,
  variant,
}: DraftingPlatePlaceholderProps) {
  return (
    <svg
      viewBox="0 0 1600 1000"
      fill="none"
      className="drafting-svg-plate"
      aria-hidden="true"
    >
      <rect width="1600" height="1000" fill="#221F20" />
      <path
        d="M800 140V860M200 500H1400"
        stroke="rgba(255, 255, 255, 0.08)"
        strokeWidth="1.2"
      />
      {variant === 'coming_folder' ? (
        <g>
          <circle
            cx="800"
            cy="390"
            r="105"
            stroke="#FFA41B"
            strokeWidth="1.6"
            strokeDasharray="7 7"
            opacity="0.82"
          />
          <text
            x="800"
            y="605"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="var(--aw-font-display)"
            fontSize="56"
            fontWeight="500"
            letterSpacing="-1"
          >
            {label}
          </text>
          <text
            x="800"
            y="675"
            textAnchor="middle"
            fill="#A09D96"
            fontFamily="var(--aw-font-body)"
            fontSize="30"
          >
            {indexNumber} · {subLabel}
          </text>
        </g>
      ) : (
        <g>
          <circle
            cx="800"
            cy="500"
            r="240"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1.2"
          />
          <text
            x="800"
            y="486"
            textAnchor="middle"
            fill="#FFFDDB"
            fontFamily="var(--aw-font-display)"
            fontSize="54"
            fontWeight="500"
            letterSpacing="-1"
          >
            {label}
          </text>
          <text
            x="800"
            y="556"
            textAnchor="middle"
            fill="#A09D96"
            fontFamily="var(--aw-font-body)"
            fontSize="30"
          >
            {indexNumber} · {subLabel}
          </text>
        </g>
      )}
    </svg>
  );
}
