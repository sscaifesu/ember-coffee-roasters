interface IconProps {
  size?: number;
  className?: string;
  strokeWidth?: number;
}

function base(p: IconProps) {
  return {
    width: p.size ?? 20,
    height: p.size ?? 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: p.strokeWidth ?? 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: p.className,
    "aria-hidden": true,
  };
}

export const BeanIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <g transform="rotate(-28 12 12)">
      <ellipse cx="12" cy="12" rx="6.4" ry="8.8" />
      <path d="M12 3.6c-2.8 2.4-2.8 5.8 0 8.4s2.8 5.8 0 8.2" />
    </g>
  </svg>
);

export const FlameIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3c1.1 3.4-4.4 5.2-4.4 9.6a4.4 4.4 0 0 0 8.8 0c0-1.9-.9-3.4-2-5-.3 1.1-1 1.9-2.1 2.2.6-2.1-.3-4.8-.3-6.8z" />
  </svg>
);

export const MountainIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3 19L9.5 8l3.5 5.5L16.5 8l4.5 11H3z" />
    <path d="M12 4.5v.01" />
  </svg>
);

export const CartIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 8.2h14l-1.4 10.6a2 2 0 0 1-2 1.7H8.4a2 2 0 0 1-2-1.7L5 8.2z" />
    <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
  </svg>
);

export const SearchIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M20 20l-4.2-4.2" />
  </svg>
);

export const PlusIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 5.5v13M5.5 12h13" />
  </svg>
);

export const MinusIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5.5 12h13" />
  </svg>
);

export const CloseIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const CheckIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const TrashIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 7h14M10 7V5.5A1.5 1.5 0 0 1 11.5 4h1A1.5 1.5 0 0 1 14 5.5V7M8 7l.7 12a1.8 1.8 0 0 0 1.8 1.7h3a1.8 1.8 0 0 0 1.8-1.7L16 7" />
    <path d="M10.3 11v6M13.7 11v6" />
  </svg>
);

export const ArrowRightIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4.5 12h15M13.5 6l6 6-6 6" />
  </svg>
);

export const ArrowDownIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 4.5v15M6 13.5l6 6 6-6" />
  </svg>
);

export const TruckIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M2.5 6h11v11h-11zM13.5 10h4.2l3.8 3.8V17h-8" />
    <circle cx="6.5" cy="17.8" r="1.9" />
    <circle cx="17" cy="17.8" r="1.9" />
  </svg>
);

export const LeafIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 19C5 9 12 4.5 19.5 4.5c0 10-6 14.5-14.5 14.5z" />
    <path d="M5 19c3-5.5 6.5-8.5 10-10.5" />
  </svg>
);

export const DropIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3.5S6 10.2 6 14.5a6 6 0 0 0 12 0c0-4.3-6-11-6-11z" />
  </svg>
);

export const TempIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M10 4.5a2 2 0 0 1 4 0v9.2a4.5 4.5 0 1 1-4 0V4.5z" />
    <path d="M12 9.5v7" />
  </svg>
);

export const TimerIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="13" r="7.5" />
    <path d="M12 9.5V13l2.5 2M9.5 3h5" />
  </svg>
);

export const ScaleIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 20h10M12 4v16" />
    <path d="M4 8.5l8-4 8 4" />
    <path d="M4 8.5L6.5 14a2.9 2.9 0 0 1-5 0L4 8.5zM20 8.5L22.5 14a2.9 2.9 0 0 1-5 0L20 8.5z" transform="scale(0.92) translate(1 0.6)" />
  </svg>
);

export const GrindIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="7" cy="7" r="1.6" />
    <circle cx="15" cy="6" r="1.1" />
    <circle cx="18" cy="12" r="1.6" />
    <circle cx="6" cy="14" r="1.1" />
    <circle cx="11.5" cy="11" r="2" />
    <circle cx="12" cy="18" r="1.4" />
  </svg>
);

export const StarIcon = (p: IconProps) => (
  <svg {...base(p)} fill="currentColor" stroke="none">
    <path d="M12 3.6l2.5 5.2 5.7.7-4.2 4 1.1 5.6-5.1-2.8-5.1 2.8 1.1-5.6-4.2-4 5.7-.7L12 3.6z" />
  </svg>
);

export const RefreshIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4.5 12a7.5 7.5 0 0 1 13-5.1L20 9.5M20 4.5v5h-5M19.5 12a7.5 7.5 0 0 1-13 5.1L4 14.5M4 19.5v-5h5" />
  </svg>
);

export const PinIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 21s-6.5-5.4-6.5-10.3a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21z" />
    <circle cx="12" cy="10.5" r="2.3" />
  </svg>
);

export const PhoneIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 4.5h4l1.5 4.5-2.2 1.7a12 12 0 0 0 5 5L15 13.5l4.5 1.5v4a1.8 1.8 0 0 1-2 1.8C10 20 4 14 3.2 6.5A1.8 1.8 0 0 1 5 4.5z" />
  </svg>
);

export const MailIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="M4.5 7.5l7.5 5.5 7.5-5.5" />
  </svg>
);

export const ChatPayIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 4.5c-4.7 0-8.5 3-8.5 6.8 0 2.2 1.3 4.1 3.3 5.4L6 19.5l3.2-1.4c.9.2 1.8.4 2.8.4 4.7 0 8.5-3.1 8.5-6.9S16.7 4.5 12 4.5z" />
    <path d="M9 10.4h.01M12 10.4h.01M15 10.4h.01" strokeWidth={2.4} />
  </svg>
);

export const ScanPayIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
    <path d="M8.5 8.5h3v3h-3zM13.5 13h2v2h-2zM8.5 14.5v.01M15.5 8.5v.01" />
  </svg>
);

export const CupIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4.5 9h12v6.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V9z" />
    <path d="M16.5 10.5h1.2a2.6 2.6 0 0 1 0 5.2h-1.6" />
    <path d="M8 5.5c-.8 1-.8 1.6 0 2.6M12 5.5c-.8 1-.8 1.6 0 2.6" />
  </svg>
);

export const SparkIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8L12 3.5z" />
    <path d="M18.5 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z" />
  </svg>
);
