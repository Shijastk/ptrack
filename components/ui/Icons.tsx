import type { ReactNode, SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const Stroke = ({
  children,
  ...props
}: IconProps & { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {children}
  </svg>
)

const Fill = ({
  children,
  ...props
}: IconProps & { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    {children}
  </svg>
)

export const SearchIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx={11} cy={11} r={8} />
    <path d="m21 21-4.35-4.35" />
  </Stroke>
)

export const SearchOffIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx={11} cy={11} r={8} />
    <path d="m21 21-4.35-4.35" />
    <path d="M8 11h6" />
  </Stroke>
)

export const CheckCircleIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
    <path d="M8 12l3 3 5-5" />
  </Stroke>
)

export const InfoIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx={12} cy={12} r={10} />
    <path d="M12 16v-4M12 8h.01" />
  </Stroke>
)

export const PlusIcon = (p: IconProps) => (
  <Stroke {...p}>
    <line x1={12} y1={5} x2={12} y2={19} />
    <line x1={5} y1={12} x2={19} y2={12} />
  </Stroke>
)

export const CloseIcon = (p: IconProps) => (
  <Stroke {...p}>
    <line x1={18} y1={6} x2={6} y2={18} />
    <line x1={6} y1={6} x2={18} y2={18} />
  </Stroke>
)

export const TruckTagIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x={1} y={3} width={15} height={13} rx={1} />
    <path d="M16 8h4l3 5v3h-7V8z" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </Stroke>
)

export const TruckIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M10 17h4V5H2v12h3" />
    <path d="M14 8h4l4 4v5h-3" />
    <circle cx={7} cy={17} r={2} />
    <circle cx={17} cy={17} r={2} />
  </Stroke>
)

export const ShoppingCartIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx={9} cy={21} r={1} />
    <circle cx={20} cy={21} r={1} />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </Stroke>
)

export const HelpCircleIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx={12} cy={12} r={10} />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1={12} y1={17} x2="12.01" y2={17} />
  </Stroke>
)

export const HomeIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </Stroke>
)

export const HomeSimpleIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </Stroke>
)

export const BellTabletIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
    <line x1={6} y1={1} x2={6} y2={4} />
    <line x1={10} y1={1} x2={10} y2={4} />
    <line x1={14} y1={1} x2={14} y2={4} />
  </Stroke>
)

export const BellIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </Stroke>
)

export const TabletIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x={2} y={3} width={20} height={14} rx={2} ry={2} />
    <line x1={8} y1={21} x2={16} y2={21} />
    <line x1={12} y1={17} x2={12} y2={21} />
  </Stroke>
)

export const PhoneIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x={5} y={2} width={14} height={20} rx={2} />
    <path d="M12 18h.01" />
  </Stroke>
)

export const MailIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x={2} y={4} width={20} height={16} rx={2} />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </Stroke>
)

export const PhoneCallIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.89 11.8a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.8 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.7a16 16 0 0 0 8 8l1.06-1.06a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </Stroke>
)

export const ShareIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx={18} cy={5} r={3} />
    <circle cx={6} cy={12} r={3} />
    <circle cx={18} cy={19} r={3} />
    <path d="m8.59 13.51 6.83 3.98" />
    <path d="m15.41 6.51-6.82 3.98" />
  </Stroke>
)

export const ClockIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx={12} cy={12} r={10} />
    <polyline points="12 6 12 12 16 14" />
  </Stroke>
)

export const ClockHandsIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx={12} cy={12} r={10} />
    <path d="M12 6v6l4 2" />
  </Stroke>
)

export const MapPinIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx={12} cy={10} r={3} />
  </Stroke>
)

export const CopyIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x={9} y={9} width={13} height={13} rx={2} ry={2} />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </Stroke>
)

export const BoxIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </Stroke>
)

export const ChevronLeftIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M15 18l-6-6 6-6" />
  </Stroke>
)

export const ChevronRightIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M9 18l6-6-6-6" />
  </Stroke>
)

export const ChevronDownIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M6 9l6 6 6-6" />
  </Stroke>
)

export const ArrowRightIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </Stroke>
)

export const ArrowRightLongIcon = (p: IconProps) => (
  <Stroke {...p}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </Stroke>
)

export const PackageIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m21 16-9 5-9-5V8l9-5 9 5z" />
    <path d="m3.3 7 8.7 5 8.7-5" />
    <path d="M12 22V12" />
  </Stroke>
)

export const Package3DIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </Stroke>
)

export const LinkIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.71-1.71" />
  </Stroke>
)

export const CheckIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M20 6 9 17l-5-5" />
  </Stroke>
)

export const MessageCircleIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </Stroke>
)

export const GridIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
  </Stroke>
)

export const GlobeIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </Stroke>
)

export const CreditCardIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4" />
    <path d="M4 6v12c0 1.1.9 2 2 2h14v-4" />
    <path d="M18 12a2 2 0 0 0 0 4h4v-4z" />
  </Stroke>
)

export const PlusCircleIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="16" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </Stroke>
)

export const StarIcon = (p: IconProps) => (
  <Fill {...p}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Fill>
)

export const LightningIcon = (p: IconProps) => (
  <Fill {...p}>
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </Fill>
)

export const DotIcon = (p: IconProps) => (
  <Fill {...p}>
    <circle cx={12} cy={12} r={4} />
  </Fill>
)

export const AppleIcon = (p: IconProps) => (
  <Fill {...p}>
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </Fill>
)
