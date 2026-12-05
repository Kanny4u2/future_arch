import { Icon, SolidIcon } from "./Icon";

export const SOCIAL_ICONS = {
  linkedin: (
    <SolidIcon>
      <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.3 0-2.95-1.8-2.95s-2.07 1.4-2.07 2.85V21h-4z" />
    </SolidIcon>
  ),
  instagram: (
    <Icon>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </Icon>
  ),
  x: (
    <SolidIcon>
      <path d="M18.9 2H22l-7.5 8.6L23 22h-6.8l-5.3-7-6 7H2l8-9.2L1.5 2h7l4.8 6.4L18.9 2zm-2.4 18h1.9L7.6 4H5.6l10.9 16z" />
    </SolidIcon>
  ),
  facebook: (
    <SolidIcon>
      <path d="M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.5V12h2.7l-.4 2.9h-2.3v7A10 10 0 0022 12z" />
    </SolidIcon>
  ),
  youtube: (
    <SolidIcon>
      <path d="M22 12s0-3.2-.4-4.7a2.5 2.5 0 00-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.5A2.5 2.5 0 002.4 7.3C2 8.8 2 12 2 12s0 3.2.4 4.7a2.5 2.5 0 001.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.5a2.5 2.5 0 001.8-1.8C22 15.2 22 12 22 12zm-12 3V9l5 3z" />
    </SolidIcon>
  ),
  tiktok: (
    <SolidIcon>
      <path d="M16.5 3c.4 2 1.6 3.6 3.5 3.9v2.6c-1.2 0-2.4-.3-3.5-.9v5.8a5.4 5.4 0 11-5.4-5.4c.3 0 .6 0 .9.1v2.7a2.7 2.7 0 102 2.6V3h2.5z" />
    </SolidIcon>
  ),
  google: (
    <SolidIcon>
      <path d="M12 10.2v3.9h5.4a4.7 4.7 0 01-2 3.1l3.2 2.5c1.9-1.7 2.9-4.3 2.9-7.3 0-.7-.1-1.4-.2-2H12z" />
      <path d="M6.4 14.3l-.7.6-2.5 1.9A10 10 0 0012 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1z" />
      <path d="M3.2 7.6A10 10 0 002 12c0 1.6.4 3.1 1.1 4.4l3.3-2.6a6 6 0 010-3.7z" />
      <path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 003.2 7.6l3.3 2.6C7.2 7.8 9.4 6 12 6z" />
    </SolidIcon>
  ),
};

export type SocialIconName = keyof typeof SOCIAL_ICONS;
