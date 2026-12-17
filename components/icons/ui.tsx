import { Icon } from "./Icon";

const ROUND = { strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const ArrowRightIcon = () => (
  <Icon>
    <path d="M5 12h14M13 6l6 6-6 6" {...ROUND} />
  </Icon>
);

export const ChevronDownIcon = () => (
  <Icon width="13" height="13">
    <path d="M6 9l6 6 6-6" {...ROUND} />
  </Icon>
);

export const MapPinIcon = () => (
  <Icon>
    <path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </Icon>
);

export const OfficeIcon = () => (
  <Icon>
    <path d="M5 21V7l5-3 5 3v14M9 21v-4h2v4M9 11h2M9 14h2M19 21V11l-4-2.5" />
  </Icon>
);

export const MailIcon = () => (
  <Icon>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </Icon>
);

export const PhoneIcon = () => (
  <Icon>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </Icon>
);

export const GlobeIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a15 15 0 010 18 15 15 0 010-18z" />
  </Icon>
);

export const DirectionsIcon = () => (
  <Icon strokeWidth="1.6" aria-hidden="true">
    <path d="M12 2 2 12l10 10 10-10Z" />
    <path d="M8.5 13.5v-2a2 2 0 0 1 2-2h5" />
    <path d="m13.5 7.5 2 2-2 2" />
  </Icon>
);

export const SendIcon = () => (
  <Icon>
    <path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" />
  </Icon>
);
