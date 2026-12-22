import { useId } from 'react';

/**
 * Official inline SVG logos for DIEL.DEV.
 * - `TechLogo`: full-color official brand logos (used in CaseStudyDrawer & badges)
 * - `KeycapLogo`: crisp high-contrast keycap-legend variants designed specifically
 *   for vibrant colored 3D mechanical keycaps (white on saturated/dark caps,
 *   deep `#18181A` ink on yellow JS & off-white Enter caps).
 */

export function TechLogo({ logoKey, className = 'h-7 w-7' }) {
  const uid = useId();
  const base = {
    viewBox: '0 0 48 48',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    'aria-hidden': true,
  };

  switch (logoKey) {
    case 'c':
      return (
        <svg {...base}>
          <path d="M24 4L41.5 14V34L24 44L6.5 34V14L24 4Z" fill="#283593" />
          <path d="M41.5 14V34L24 44V24L41.5 14Z" fill="#1E2870" />
          <path d="M24 4L41.5 14L24 24L6.5 14L24 4Z" fill="#3F51B5" />
          <path
            d="M31.6 18.2C29.8 16.2 27.1 15 24 15C18.5 15 14.5 18.9 14.5 24C14.5 29.1 18.5 33 24 33C27.2 33 29.9 31.7 31.7 29.6"
            stroke="#FFFFFF"
            strokeWidth="4.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'cpp':
      return (
        <svg {...base}>
          <path d="M24 4L41.5 14V34L24 44L6.5 34V14L24 4Z" fill="#00599C" />
          <path d="M41.5 14V34L24 44V24L41.5 14Z" fill="#004482" />
          <path d="M24 4L41.5 14L24 24L6.5 14L24 4Z" fill="#659AD2" />
          <path
            d="M25.4 17.8C24 16.7 22.3 16 20.4 16C15.8 16 12.4 19.3 12.4 24C12.4 28.7 15.8 32 20.4 32C22.4 32 24.1 31.3 25.5 30.1"
            stroke="#FFFFFF"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M29.4 21.3V26.7M26.7 24H32.1M36.3 21.3V26.7M33.6 24H39"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'html':
    case 'html5':
      return (
        <svg {...base}>
          <path d="M8 5L11 39L24 43L37 39L40 5H8Z" fill="#E34F26" />
          <path d="M24 8V39.8L34.3 36.8L36.7 8H24Z" fill="#EF652A" />
          <path
            d="M24 16.5H17.8L17.4 12.2H24V8H12.9L14 20.7H24V16.5ZM24 29.8L19.1 28.5L18.8 24.9H14.5L15.1 31.8L24 34.3V29.8Z"
            fill="#EBEBEB"
          />
          <path
            d="M24 16.5V20.7H29.6L29.1 28.5L24 29.8V34.3L32.9 31.8L34.1 16.5H24ZM24 8V12.2H34.7L35.1 8H24Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css':
    case 'css3':
      return (
        <svg {...base}>
          <path d="M8 5L11 39L24 43L37 39L40 5H8Z" fill="#1572B6" />
          <path d="M24 8V39.8L34.3 36.8L36.7 8H24Z" fill="#33A9DC" />
          <path
            d="M24 16.5H14.5L14.9 20.7H24V16.5ZM24 8H13.7L14.1 12.2H24V8ZM24 29.8L19.1 28.5L18.8 24.9H14.5L15.1 31.8L24 34.3V29.8Z"
            fill="#EBEBEB"
          />
          <path
            d="M24 16.5V20.7H29.6L29.1 28.5L24 29.8V34.3L32.9 31.8L34.7 8H24V12.2H30.2L29.8 16.5H24Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg {...base}>
          <rect x="4" y="4" width="40" height="40" rx="6" fill="#3178C6" />
          <path
            d="M11.5 22.5H23.5V25.8H19.4V37.8H15.6V25.8H11.5V22.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M25.6 34.4C26.7 36.2 28.9 38 32.3 38C36 38 38.6 36.1 38.6 32.9C38.6 30.1 36.9 28.8 33.7 27.5L32.6 27C30.8 26.2 30 25.7 30 24.7C30 23.8 30.8 23.1 32 23.1C33.2 23.1 34 23.7 34.7 24.8L37.7 22.9C36.5 20.9 34.7 19.9 32 19.9C28.5 19.9 26.2 22 26.2 24.9C26.2 27.6 27.9 29.1 30.8 30.3L31.9 30.8C33.8 31.6 34.7 32.1 34.7 33.2C34.7 34.3 33.7 34.9 32.1 34.9C30.2 34.9 29.1 34 28.3 32.6L25.6 34.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'supabase':
      return (
        <svg {...base}>
          <path
            d="M27.3 41.2C26.3 42.4 24.3 41.7 24.3 40.2V26H38.5C40.7 26 41.9 28.6 40.5 30.3L27.3 41.2Z"
            fill="#249361"
          />
          <path
            d="M20.7 6.8C21.7 5.6 23.7 6.3 23.7 7.8V22H9.5C7.3 22 6.1 19.4 7.5 17.7L20.7 6.8Z"
            fill="#3ECF8E"
          />
        </svg>
      );

    case 'postgresql':
      return (
        <svg {...base}>
          <path
            d="M32.8 11.2C29.8 8.8 25.4 8.5 22.8 9.8C20.4 8.6 15.8 9 13 11.8C10 14.8 9.6 20.6 11.4 25.4C12.6 28.6 15 30.5 17.4 30.2C18.2 30.1 19.2 29.6 19.8 28.8V35.2C19.8 37.8 21.8 39.6 24.4 39.6C26.8 39.6 28.4 38 28.8 35.8L29.6 30.6C32.4 30.6 35.2 28.5 36.6 25C38.6 20.1 36.4 14.1 32.8 11.2Z"
            fill="#336791"
          />
          <circle cx="19.5" cy="18.2" r="2" fill="#FFFFFF" />
          <path
            d="M25.2 22.5V35.2C25.2 36.4 24.4 37.2 23.3 37.2"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M30.5 16.5C32.6 18.2 33.2 21.8 31.8 25"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...base}>
          <rect x="4" y="4" width="40" height="40" rx="6" fill="#F7DF1E" />
          <path
            d="M24.2 33.4C24.2 37.3 21.9 39.2 18.5 39.2C15.6 39.2 13.8 37.7 12.9 35.8L16 33.9C16.6 35 17.2 35.9 18.4 35.9C19.6 35.9 20.4 35.4 20.4 33.5V21.5H24.2V33.4Z"
            fill="#181818"
          />
          <path
            d="M29.4 33.7C30.2 35 31.3 36 33.2 36C34.8 36 35.8 35.2 35.8 34.1C35.8 32.8 34.8 32.3 33.1 31.5L32.1 31.1C29.3 29.9 27.4 28.4 27.4 25.3C27.4 22.4 29.6 20.2 33.1 20.2C35.6 20.2 37.4 21.1 38.7 23.3L35.7 25.2C35 24 34.3 23.5 33.1 23.5C31.9 23.5 31.2 24.2 31.2 25.2C31.2 26.4 31.9 26.9 33.7 27.7L34.7 28.1C38 29.5 39.8 31 39.8 34.1C39.8 37.6 37 39.5 33.3 39.5C29.7 39.5 27.3 37.8 26.2 35.6L29.4 33.7Z"
            fill="#181818"
          />
        </svg>
      );

    case 'react':
      return (
        <svg {...base}>
          <circle cx="24" cy="24" r="3.8" fill="#087EA4" />
          <ellipse cx="24" cy="24" rx="18" ry="7" stroke="#087EA4" strokeWidth="2.5" />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7"
            transform="rotate(60 24 24)"
            stroke="#087EA4"
            strokeWidth="2.5"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7"
            transform="rotate(120 24 24)"
            stroke="#087EA4"
            strokeWidth="2.5"
          />
        </svg>
      );

    case 'csharp':
      return (
        <svg {...base}>
          <path d="M24 4L41.5 14V34L24 44L6.5 34V14L24 4Z" fill="#68217A" />
          <path d="M41.5 14V34L24 44V24L41.5 14Z" fill="#511A61" />
          <path d="M24 4L41.5 14L24 24L6.5 14L24 4Z" fill="#823097" />
          <path
            d="M25.6 17.5C24.2 16.5 22.5 16 20.6 16C15.9 16 12.6 19.3 12.6 24C12.6 28.7 15.9 32 20.6 32C22.6 32 24.3 31.4 25.6 30.4"
            stroke="#FFFFFF"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M30.4 19.5V28.5M34.8 19.5V28.5M28.2 22.2H37M28.2 25.8H37"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'powerapps':
      return (
        <svg {...base}>
          <path
            d="M22.8 5.2L5.2 22.8C4.5 23.5 4.5 24.5 5.2 25.2L22.8 42.8C23.5 43.5 24.5 43.5 25.2 42.8L37 31L22.8 5.2Z"
            fill="#742774"
          />
          <path
            d="M25.2 5.2L15.4 15L29.6 29.2L42.8 25.2C43.5 24.5 43.5 23.5 42.8 22.8L25.2 5.2Z"
            fill="#B446A8"
          />
          <path d="M24 14.2L14.2 24L24 33.8L33.8 24L24 14.2Z" fill="#E382D5" />
          <path
            d="M33.8 24L24 33.8L25.2 42.8L42.8 25.2C43.5 24.5 43.5 23.5 42.8 22.8L33.8 24Z"
            fill="#9C3492"
            opacity="0.88"
          />
        </svg>
      );

    case 'powerautomate':
      return (
        <svg {...base}>
          <path
            d="M6.5 9.5H27.2L41.5 24L27.2 38.5H6.5L20.5 24L6.5 9.5Z"
            fill="#0066FF"
          />
          <path
            d="M27.2 9.5L41.5 24L31.2 24L18.8 11.6L21 9.5H27.2Z"
            fill="#4DA3FF"
          />
          <path d="M6.5 38.5H27.2L41.5 24H20.5L6.5 38.5Z" fill="#2B84FF" />
        </svg>
      );

    case 'sharepoint':
      return (
        <svg {...base}>
          <circle cx="28.5" cy="15.5" r="9.5" fill="#036C70" />
          <circle cx="34.5" cy="27.5" r="7.5" fill="#1A9BA1" />
          <circle cx="26" cy="35" r="6" fill="#37C6D0" />
          <rect x="6" y="14.5" width="19" height="19" rx="3.5" fill="#03585B" />
          <path
            d="M18.9 20.6C18.2 19.9 17 19.5 15.6 19.5C13.7 19.5 12.4 20.4 12.4 21.8C12.4 23.2 13.7 23.8 15.6 24.3C17.5 24.8 18.9 25.4 18.9 27C18.9 28.6 17.4 29.7 15.3 29.7C13.8 29.7 12.5 29.2 11.7 28.4"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'sqlserver':
      return (
        <svg {...base}>
          <ellipse cx="24" cy="12" rx="14" ry="5.2" fill="#D94442" />
          <path
            d="M10 12V24C10 26.9 16.3 29.2 24 29.2C31.7 29.2 38 26.9 38 24V12C38 14.9 31.7 17.2 24 17.2C16.3 17.2 10 14.9 10 12Z"
            fill="#B82A28"
          />
          <path
            d="M10 24V36C10 38.9 16.3 41.2 24 41.2C31.7 41.2 38 38.9 38 36V24C38 26.9 31.7 29.2 24 29.2C16.3 29.2 10 26.9 10 24Z"
            fill="#961D1C"
          />
        </svg>
      );

    case 'tailwind':
      return (
        <svg {...base}>
          <path
            d="M15 20.5C16.3 15.2 19.6 12.5 25 12.5C30.8 12.5 32 16.8 35 17.6C37.1 18.1 39 17.3 40.5 15.3C39.2 20.6 35.9 23.3 30.5 23.3C24.7 23.3 23.5 19 20.5 18.2C18.4 17.7 16.5 18.5 15 20.5Z"
            fill="#06B6D4"
          />
          <path
            d="M7.5 31.3C8.8 26 12.1 23.3 17.5 23.3C23.3 23.3 24.5 27.6 27.5 28.4C29.6 28.9 31.5 28.1 33 26.1C31.7 31.4 28.4 34.1 23 34.1C17.2 34.1 16 29.8 13 29C10.9 28.5 9 29.3 7.5 31.3Z"
            fill="#06B6D4"
          />
        </svg>
      );

    case 'vite':
      return (
        <svg {...base}>
          <path
            d="M41.5 10.2L25 40.2C24.6 41 23.4 41 23 40.2L6.5 10.2C6 9.3 6.8 8.3 7.7 8.5L24 11.4L40.3 8.5C41.2 8.3 42 9.3 41.5 10.2Z"
            fill="#646CFF"
          />
          <path
            d="M29.4 6.5L19.8 21.8L25.4 20.5L22.8 31.5L32.4 16.2L26.8 17.5L29.4 6.5Z"
            fill="#FFCA28"
          />
        </svg>
      );

    case 'fluentui':
      return (
        <svg {...base}>
          <rect x="8" y="9" width="32" height="11" rx="2.5" fill="#0078D4" />
          <rect x="8" y="24" width="19" height="15" rx="2.5" fill="#28A8EA" />
          <rect x="31" y="24" width="9" height="15" rx="2.5" fill="#50E6FF" />
        </svg>
      );

    case 'pwa':
      return (
        <svg {...base}>
          <rect x="6" y="10" width="36" height="28" rx="6" fill="#5A0FC8" />
          <path
            d="M13 30V18H17.2C19.3 18 20.6 19.2 20.6 21.1C20.6 23 19.3 24.2 17.2 24.2H15.4V30H13ZM15.4 22.2H17C17.9 22.2 18.4 21.8 18.4 21.1C18.4 20.4 17.9 20 17 20H15.4V22.2Z"
            fill="#FFFFFF"
          />
          <path
            d="M22.2 18H24.6L26 26.2L27.9 18H30L31.9 26.2L33.3 18H35.6L33.1 30H30.8L29 22.3L27.1 30H24.8L22.2 18Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'vercel':
      return (
        <svg {...base}>
          <path d="M24 9L41 38H7L24 9Z" fill="currentColor" />
        </svg>
      );

    case 'github':
      return (
        <svg {...base}>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 6C14 6 6 14.1 6 24.2C6 32.2 11.2 39 18.3 41.4C19.2 41.6 19.5 41 19.5 40.5C19.5 40.1 19.5 38.9 19.5 37.3C14.5 38.4 13.4 34.9 13.4 34.9C12.6 32.8 11.4 32.3 11.4 32.3C9.8 31.2 11.5 31.2 11.5 31.2C13.3 31.3 14.3 33.1 14.3 33.1C15.9 35.9 18.5 35.1 19.6 34.6C19.8 33.4 20.2 32.6 20.7 32.2C16.7 31.7 12.5 30.2 12.5 23.3C12.5 21.3 13.2 19.7 14.4 18.5C14.2 18 13.6 16.1 14.6 13.6C14.6 13.6 16.1 13.1 19.6 15.5C21 15.1 22.5 14.9 24 14.9C25.5 14.9 27 15.1 28.4 15.5C31.9 13.1 33.4 13.6 33.4 13.6C34.4 16.1 33.8 18 33.6 18.5C34.8 19.7 35.5 21.3 35.5 23.3C35.5 30.2 31.3 31.7 27.3 32.2C27.9 32.7 28.5 33.8 28.5 35.5C28.5 37.9 28.5 39.8 28.5 40.5C28.5 41 28.8 41.6 29.7 41.4C36.8 39 42 32.2 42 24.2C42 14.1 34 6 24 6Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'claudecode':
      return (
        <svg {...base}>
          <rect x="5" y="5" width="38" height="38" rx="10" fill="#D97757" />
          <g stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round">
            <path d="M24 11.5V36.5" />
            <path d="M11.5 24H36.5" />
            <path d="M15.2 15.2L32.8 32.8" />
            <path d="M32.8 15.2L15.2 32.8" />
          </g>
          <circle cx="24" cy="24" r="3.4" fill="#FFFFFF" />
        </svg>
      );

    case 'gemini':
      return (
        <svg {...base}>
          <defs>
            {/* Official Google Gemini 4-color sparkle gradient (Red / Yellow / Green / Blue) */}
            <linearGradient id={`${uid}-g-base`} x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EA4335" />
              <stop offset="35%" stopColor="#FBBC05" />
              <stop offset="68%" stopColor="#34A853" />
              <stop offset="100%" stopColor="#4285F4" />
            </linearGradient>
            <radialGradient id={`${uid}-g-blue`} cx="76%" cy="24%" r="58%">
              <stop offset="0%" stopColor="#4285F4" stopOpacity="1" />
              <stop offset="65%" stopColor="#4285F4" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#4285F4" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}-g-red`} cx="22%" cy="22%" r="54%">
              <stop offset="0%" stopColor="#EA4335" stopOpacity="0.98" />
              <stop offset="65%" stopColor="#EA4335" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#EA4335" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}-g-yellow`} cx="24%" cy="78%" r="54%">
              <stop offset="0%" stopColor="#FBBC05" stopOpacity="0.98" />
              <stop offset="65%" stopColor="#FBBC05" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FBBC05" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}-g-green`} cx="76%" cy="78%" r="56%">
              <stop offset="0%" stopColor="#34A853" stopOpacity="0.98" />
              <stop offset="65%" stopColor="#34A853" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
            </radialGradient>
            <clipPath id={`${uid}-g-clip`}>
              <path d="M24 5.5C25.9 15.8 32.2 22.1 42.5 24C32.2 25.9 25.9 32.2 24 42.5C22.1 32.2 15.8 25.9 5.5 24C15.8 22.1 22.1 15.8 24 5.5Z" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${uid}-g-clip)`}>
            <rect x="4" y="4" width="40" height="40" fill={`url(#${uid}-g-base)`} />
            <rect x="4" y="4" width="40" height="40" fill={`url(#${uid}-g-red)`} />
            <rect x="4" y="4" width="40" height="40" fill={`url(#${uid}-g-yellow)`} />
            <rect x="4" y="4" width="40" height="40" fill={`url(#${uid}-g-green)`} />
            <rect x="4" y="4" width="40" height="40" fill={`url(#${uid}-g-blue)`} />
          </g>
        </svg>
      );

    case 'antigravity':
      return (
        <svg {...base}>
          <path
            d="M24 7.5L39 38.5H31.8L24 22.2L16.2 38.5H9L24 7.5Z"
            fill="#2563EB"
          />
          <path
            d="M11 32.5C15.5 27.5 32.5 27.5 37 32.5"
            stroke="#60A5FA"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="15.5" r="2.6" fill="#FFFFFF" />
        </svg>
      );

    case 'codex':
      return (
        <svg {...base}>
          <defs>
            <radialGradient id="codex-cloud-grad" cx="38%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#9DB2FF" />
              <stop offset="48%" stopColor="#6374FF" />
              <stop offset="100%" stopColor="#3B42F6" />
            </radialGradient>
          </defs>
          {/* Official 6-lobe Codex cloud-blossom silhouette */}
          <g fill="url(#codex-cloud-grad)">
            <circle cx="24" cy="24" r="11.5" />
            <circle cx="23.5" cy="14" r="8.2" />
            <circle cx="32.5" cy="18.2" r="7.6" />
            <circle cx="33.5" cy="27.8" r="7.5" />
            <circle cx="25.2" cy="34.2" r="7.8" />
            <circle cx="15.8" cy="30.2" r="7.6" />
            <circle cx="14.6" cy="20.6" r="7.6" />
          </g>
          {/* Bold >_ terminal prompt */}
          <path
            d="M17.6 18.8L22.6 23.8L17.6 28.8"
            stroke="#FFFFFF"
            strokeWidth="3.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M25.4 28.6H31.8"
            stroke="#FFFFFF"
            strokeWidth="3.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'git':
    default:
      return (
        <svg {...base}>
          <rect
            x="24"
            y="4.5"
            width="27.6"
            height="27.6"
            rx="4.5"
            transform="rotate(45 24 4.5)"
            fill="#F05032"
          />
          <circle cx="24" cy="18" r="2.8" fill="#FFFFFF" />
          <circle cx="24" cy="31" r="2.8" fill="#FFFFFF" />
          <circle cx="31" cy="24.5" r="2.8" fill="#FFFFFF" />
          <path
            d="M19.5 13.5L24 18V31M24 18L31 24.5"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/**
 * High-contrast monochrome/white (or dark ink on light/yellow caps) SVG icons
 * tailored specifically for vibrant 3D mechanical keycap top faces.
 */
export function KeycapLogo({ logoKey, ink = 'light', className = 'h-7 w-7' }) {
  const uid = useId();
  const fill = ink === 'dark' ? '#18181A' : '#FFFFFF';
  const base = {
    viewBox: '0 0 48 48',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    'aria-hidden': true,
  };

  switch (logoKey) {
    case 'c':
      return (
        <svg {...base}>
          <path
            d="M32.4 17.6C30.4 15.2 27.4 13.8 24 13.8C17.8 13.8 13.4 18.2 13.4 24C13.4 29.8 17.8 34.2 24 34.2C27.5 34.2 30.5 32.7 32.5 30.2"
            stroke={fill}
            strokeWidth="4.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'cpp':
      return (
        <svg {...base}>
          <path
            d="M23.5 16.5C21.9 15.1 19.9 14.3 17.6 14.3C12.3 14.3 8.5 18.4 8.5 24C8.5 29.6 12.3 33.7 17.6 33.7C19.9 33.7 22 32.8 23.6 31.4"
            stroke={fill}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M28.6 20.5V27.5M25.1 24H32.1M37 20.5V27.5M33.5 24H40.5"
            stroke={fill}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'html':
    case 'html5':
      return (
        <svg {...base}>
          <path
            d="M9 6L11.8 37.5L24 41.2L36.2 37.5L39 6H9Z"
            stroke={fill}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M32.5 14.5H16.2L17 23H31.2L30.2 32.5L24 34.4L17.8 32.5L17.4 28.2"
            stroke={fill}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'css':
    case 'css3':
      return (
        <svg {...base}>
          <path
            d="M9 6L11.8 37.5L24 41.2L36.2 37.5L39 6H9Z"
            stroke={fill}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M16 14.5H32.2L31.4 23H19.4M31.4 23L30.2 32.5L24 34.4L17.8 32.5L17.4 28.2"
            stroke={fill}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg {...base}>
          <path
            d="M8.5 19.5H22.5V23.4H17.6V37.5H13.4V23.4H8.5V19.5Z"
            fill={fill}
          />
          <path
            d="M24.2 33.8C25.5 35.9 28 37.9 31.9 37.9C36.1 37.9 39.1 35.7 39.1 32.1C39.1 28.9 37.1 27.3 33.5 25.8L32.2 25.3C30.2 24.4 29.3 23.8 29.3 22.6C29.3 21.5 30.2 20.7 31.6 20.7C33 20.7 33.9 21.4 34.7 22.7L38.1 20.5C36.7 18.2 34.7 17.1 31.6 17.1C27.6 17.1 24.9 19.5 24.9 22.8C24.9 25.9 26.8 27.7 30.2 29.1L31.4 29.6C33.6 30.5 34.6 31.1 34.6 32.4C34.6 33.7 33.5 34.4 31.7 34.4C29.5 34.4 28.2 33.3 27.3 31.7L24.2 33.8Z"
            fill={fill}
          />
        </svg>
      );

    case 'supabase':
      return (
        <svg {...base}>
          <path
            d="M27.3 41.2C26.3 42.4 24.3 41.7 24.3 40.2V25.5H38.5C40.7 25.5 41.9 28.1 40.5 29.8L27.3 41.2Z"
            fill={fill}
            fillOpacity="0.68"
          />
          <path
            d="M20.7 6.8C21.7 5.6 23.7 6.3 23.7 7.8V22.5H9.5C7.3 22.5 6.1 19.9 7.5 18.2L20.7 6.8Z"
            fill={fill}
          />
        </svg>
      );

    case 'postgresql':
      return (
        <svg {...base}>
          <path
            d="M32.8 11.2C29.8 8.8 25.4 8.5 22.8 9.8C20.4 8.6 15.8 9 13 11.8C10 14.8 9.6 20.6 11.4 25.4C12.6 28.6 15 30.5 17.4 30.2C18.2 30.1 19.2 29.6 19.8 28.8V35.2C19.8 37.8 21.8 39.6 24.4 39.6C26.8 39.6 28.4 38 28.8 35.8L29.6 30.6C32.4 30.6 35.2 28.5 36.6 25C38.6 20.1 36.4 14.1 32.8 11.2Z"
            stroke={fill}
            strokeWidth="2.8"
            strokeLinejoin="round"
            fill={fill}
            fillOpacity="0.16"
          />
          <circle cx="19.5" cy="18.2" r="2.1" fill={fill} />
          <path
            d="M25.2 22.5V35.2C25.2 36.4 24.4 37.2 23.3 37.2"
            stroke={fill}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...base}>
          <path
            d="M21.8 31.8C21.8 36.1 19.2 38.2 15.4 38.2C12.2 38.2 10.1 36.6 9.1 34.5L12.6 32.4C13.3 33.7 14 34.7 15.3 34.7C16.7 34.7 17.5 34.1 17.5 32V16.5H21.8V31.8Z"
            fill={fill}
          />
          <path
            d="M28.2 32.1C29.1 33.6 30.4 34.7 32.6 34.7C34.4 34.7 35.6 33.8 35.6 32.5C35.6 31.1 34.4 30.5 32.5 29.6L31.4 29.1C28.2 27.8 26 26.1 26 22.5C26 19.2 28.5 16.7 32.5 16.7C35.3 16.7 37.4 17.7 38.9 20.2L35.5 22.4C34.7 21 33.9 20.4 32.5 20.4C31.1 20.4 30.3 21.2 30.3 22.4C30.3 23.7 31.1 24.3 33.2 25.2L34.3 25.7C38.1 27.3 40.2 29 40.2 32.5C40.2 36.5 37 38.7 32.7 38.7C28.6 38.7 25.9 36.8 24.6 34.2L28.2 32.1Z"
            fill={fill}
          />
        </svg>
      );

    case 'react':
      return (
        <svg {...base}>
          <circle cx="24" cy="24" r="3.9" fill={fill} />
          <ellipse cx="24" cy="24" rx="18.2" ry="7" stroke={fill} strokeWidth="2.8" />
          <ellipse
            cx="24"
            cy="24"
            rx="18.2"
            ry="7"
            transform="rotate(60 24 24)"
            stroke={fill}
            strokeWidth="2.8"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="18.2"
            ry="7"
            transform="rotate(120 24 24)"
            stroke={fill}
            strokeWidth="2.8"
          />
        </svg>
      );

    case 'csharp':
      return (
        <svg {...base}>
          <path
            d="M25.2 15.8C23.5 14.5 21.4 13.8 19 13.8C13.3 13.8 9.2 18 9.2 24C9.2 30 13.3 34.2 19 34.2C21.5 34.2 23.6 33.4 25.2 32.1"
            stroke={fill}
            strokeWidth="4.4"
            strokeLinecap="round"
          />
          <path
            d="M31.2 18.2V29.8M36.8 18.2V29.8M28.4 21.7H39.6M28.4 26.3H39.6"
            stroke={fill}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'powerapps':
      return (
        <svg {...base}>
          <path
            d="M23.1 6.2L6.2 23.1C5.7 23.6 5.7 24.4 6.2 24.9L23.1 41.8C23.6 42.3 24.4 42.3 24.9 41.8L41.8 24.9C42.3 24.4 42.3 23.6 41.8 23.1L24.9 6.2C24.4 5.7 23.6 5.7 23.1 6.2Z"
            stroke={fill}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M24 14.5L14.5 24L24 33.5L33.5 24L24 14.5Z"
            fill={fill}
            fillOpacity="0.3"
            stroke={fill}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M31.5 16.5L39 24L31.5 31.5"
            stroke={fill}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'powerautomate':
      return (
        <svg {...base}>
          <path
            d="M7 10.5H27L41 24L27 37.5H7L20.6 24L7 10.5Z"
            fill={fill}
            fillOpacity="0.22"
            stroke={fill}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M17 24H39.5M20.6 24L28.5 16"
            stroke={fill}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'sharepoint':
      return (
        <svg {...base}>
          <circle cx="29" cy="15.5" r="8.5" fill={fill} fillOpacity="0.25" stroke={fill} strokeWidth="2.6" />
          <circle cx="34.5" cy="27.5" r="6.8" fill={fill} fillOpacity="0.18" stroke={fill} strokeWidth="2.4" />
          <rect
            x="6.5"
            y="14.5"
            width="19"
            height="19"
            rx="3.5"
            fill={fill}
          />
          <path
            d="M19 20.5C18.3 19.8 17.2 19.4 15.8 19.4C14 19.4 12.7 20.3 12.7 21.7C12.7 23.1 14 23.7 15.8 24.2C17.6 24.7 19 25.3 19 26.9C19 28.4 17.5 29.5 15.5 29.5C14 29.5 12.8 29 12 28.2"
            stroke="#038387"
            strokeWidth="2.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'fluentui':
      return (
        <svg {...base}>
          <rect x="8" y="9" width="32" height="10.5" rx="2.5" fill={fill} />
          <rect x="8" y="23.5" width="19" height="15.5" rx="2.5" fill={fill} fillOpacity="0.82" />
          <rect x="31" y="23.5" width="9" height="15.5" rx="2.5" fill={fill} fillOpacity="0.52" />
        </svg>
      );

    case 'sqlserver':
      return (
        <svg {...base}>
          <ellipse cx="24" cy="12" rx="13.5" ry="5" fill={fill} fillOpacity="0.25" stroke={fill} strokeWidth="2.8" />
          <path
            d="M10.5 12V24C10.5 26.8 16.5 29 24 29C31.5 29 37.5 26.8 37.5 24V12"
            stroke={fill}
            strokeWidth="2.8"
          />
          <path
            d="M10.5 24V36C10.5 38.8 16.5 41 24 41C31.5 41 37.5 38.8 37.5 36V24"
            stroke={fill}
            strokeWidth="2.8"
          />
        </svg>
      );

    case 'tailwind':
      return (
        <svg {...base}>
          <path
            d="M14.5 20.5C15.9 15 19.3 12.2 25 12.2C31.1 12.2 32.3 16.7 35.5 17.5C37.7 18.1 39.7 17.2 41.2 15.1C39.9 20.6 36.4 23.4 30.8 23.4C24.7 23.4 23.5 18.9 20.3 18.1C18.1 17.5 16.1 18.4 14.5 20.5Z"
            fill={fill}
          />
          <path
            d="M6.8 31.6C8.2 26.1 11.6 23.3 17.3 23.3C23.4 23.3 24.6 27.8 27.8 28.6C30 29.2 32 28.3 33.5 26.2C32.2 31.7 28.7 34.5 23.1 34.5C17 34.5 15.8 30 12.6 29.2C10.4 28.6 8.4 29.5 6.8 31.6Z"
            fill={fill}
          />
        </svg>
      );

    case 'vite':
      return (
        <svg {...base}>
          <path
            d="M41.2 10.5L25 39.8C24.6 40.6 23.4 40.6 23 39.8L6.8 10.5C6.3 9.6 7.1 8.6 8 8.8L24 11.7L40 8.8C40.9 8.6 41.7 9.6 41.2 10.5Z"
            stroke={fill}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M28.8 7.5L19.8 21.8L25.2 20.5L22.8 31.2L31.8 16.8L26.5 18L28.8 7.5Z"
            fill={fill}
          />
        </svg>
      );

    case 'git':
      return (
        <svg {...base}>
          <rect
            x="24"
            y="6"
            width="25.5"
            height="25.5"
            rx="4"
            transform="rotate(45 24 6)"
            stroke={fill}
            strokeWidth="2.8"
          />
          <circle cx="24" cy="18.5" r="2.8" fill={fill} />
          <circle cx="24" cy="30.5" r="2.8" fill={fill} />
          <circle cx="30.5" cy="24.5" r="2.8" fill={fill} />
          <path
            d="M19.5 14L24 18.5V30.5M24 18.5L30.5 24.5"
            stroke={fill}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'github':
      return (
        <svg {...base}>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 6.5C14.3 6.5 6.5 14.4 6.5 24.2C6.5 32 11.5 38.6 18.5 40.9C19.4 41.1 19.7 40.5 19.7 40C19.7 39.6 19.7 38.4 19.7 36.9C14.8 38 13.8 34.6 13.8 34.6C13 32.6 11.8 32 11.8 32C10.2 30.9 11.9 30.9 11.9 30.9C13.7 31 14.6 32.8 14.6 32.8C16.2 35.5 18.7 34.7 19.8 34.2C20 33.1 20.4 32.3 20.9 31.9C17 31.5 12.9 29.9 12.9 23.2C12.9 21.3 13.6 19.8 14.7 18.6C14.5 18.1 13.9 16.3 14.9 13.9C14.9 13.9 16.4 13.4 19.7 15.7C21.1 15.3 22.6 15.1 24 15.1C25.4 15.1 26.9 15.3 28.3 15.7C31.6 13.4 33.1 13.9 33.1 13.9C34.1 16.3 33.5 18.1 33.3 18.6C34.4 19.8 35.1 21.3 35.1 23.2C35.1 29.9 31 31.4 27.1 31.9C27.7 32.4 28.3 33.5 28.3 35.1C28.3 37.5 28.3 39.4 28.3 40C28.3 40.5 28.6 41.1 29.5 40.9C36.5 38.6 41.5 32 41.5 24.2C41.5 14.4 33.7 6.5 24 6.5Z"
            fill={fill}
          />
        </svg>
      );

    case 'pwa':
      return (
        <svg {...base}>
          <rect x="6" y="10" width="36" height="28" rx="6" fill="#5A0FC8" />
          <path
            d="M13 30V18H17.2C19.3 18 20.6 19.2 20.6 21.1C20.6 23 19.3 24.2 17.2 24.2H15.4V30H13ZM15.4 22.2H17C17.9 22.2 18.4 21.8 18.4 21.1C18.4 20.4 17.9 20 17 20H15.4V22.2Z"
            fill="#FFFFFF"
          />
          <path
            d="M22.2 18H24.6L26 26.2L27.9 18H30L31.9 26.2L33.3 18H35.6L33.1 30H30.8L29 22.3L27.1 30H24.8L22.2 18Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'claudecode':
      return (
        <svg {...base}>
          <g stroke={fill} strokeWidth="3.1" strokeLinecap="round">
            <path d="M24 9.5V38.5" />
            <path d="M9.5 24H38.5" />
            <path d="M13.8 13.8L34.2 34.2" />
            <path d="M34.2 13.8L13.8 34.2" />
            <path d="M18.2 11L29.8 37" strokeWidth="2.2" opacity="0.72" />
            <path d="M29.8 11L18.2 37" strokeWidth="2.2" opacity="0.72" />
          </g>
          <circle cx="24" cy="24" r="4" fill={fill} />
        </svg>
      );

    case 'gemini':
      return (
        <svg {...base}>
          <defs>
            {/* Official 4-color Google Gemini sparkle on dark obsidian artisan keycap */}
            <linearGradient id={`${uid}-gc-base`} x1="7" y1="7" x2="41" y2="41" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EA4335" />
              <stop offset="35%" stopColor="#FBBC05" />
              <stop offset="68%" stopColor="#34A853" />
              <stop offset="100%" stopColor="#4285F4" />
            </linearGradient>
            <radialGradient id={`${uid}-gc-blue`} cx="78%" cy="24%" r="60%">
              <stop offset="0%" stopColor="#4285F4" stopOpacity="1" />
              <stop offset="68%" stopColor="#4285F4" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#4285F4" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}-gc-red`} cx="22%" cy="22%" r="56%">
              <stop offset="0%" stopColor="#EA4335" stopOpacity="0.98" />
              <stop offset="66%" stopColor="#EA4335" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#EA4335" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}-gc-yellow`} cx="24%" cy="78%" r="56%">
              <stop offset="0%" stopColor="#FBBC05" stopOpacity="0.98" />
              <stop offset="66%" stopColor="#FBBC05" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#FBBC05" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}-gc-green`} cx="76%" cy="78%" r="58%">
              <stop offset="0%" stopColor="#34A853" stopOpacity="0.98" />
              <stop offset="66%" stopColor="#34A853" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
            </radialGradient>
            <clipPath id={`${uid}-gc-clip`}>
              <path d="M24 5.5C25.9 16 32 22.1 42.5 24C32 25.9 25.9 32 24 42.5C22.1 32 16 25.9 5.5 24C16 22.1 22.1 16 24 5.5Z" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${uid}-gc-clip)`}>
            <rect x="4" y="4" width="40" height="40" fill={`url(#${uid}-gc-base)`} />
            <rect x="4" y="4" width="40" height="40" fill={`url(#${uid}-gc-red)`} />
            <rect x="4" y="4" width="40" height="40" fill={`url(#${uid}-gc-yellow)`} />
            <rect x="4" y="4" width="40" height="40" fill={`url(#${uid}-gc-green)`} />
            <rect x="4" y="4" width="40" height="40" fill={`url(#${uid}-gc-blue)`} />
          </g>
        </svg>
      );

    case 'antigravity':
      return (
        <svg {...base}>
          <path
            d="M24 8.5L38.5 38H31.8L24 21.8L16.2 38H9.5L24 8.5Z"
            fill={fill}
          />
          <path
            d="M10.5 32.2C15.5 26.8 32.5 26.8 37.5 32.2"
            stroke={fill}
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.78"
          />
        </svg>
      );

    case 'codex':
      return (
        <svg {...base}>
          {/* High-contrast 6-lobe Codex cloud-blossom + >_ terminal prompt for 3D keycap */}
          <g fill={fill} opacity="0.26">
            <circle cx="24" cy="24" r="11.8" />
            <circle cx="23.5" cy="13.8" r="8.3" />
            <circle cx="32.6" cy="18.2" r="7.7" />
            <circle cx="33.6" cy="27.8" r="7.6" />
            <circle cx="25.2" cy="34.4" r="7.9" />
            <circle cx="15.8" cy="30.2" r="7.7" />
            <circle cx="14.5" cy="20.6" r="7.7" />
          </g>
          <path
            d="M17.2 18.6L22.6 24L17.2 29.4"
            stroke={fill}
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M25.4 29.2H32.2"
            stroke={fill}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'vercel':
      return (
        <svg {...base}>
          <path d="M24 10L40 37H8L24 10Z" fill={fill} />
        </svg>
      );

    case 'play':
    default:
      return (
        <svg {...base}>
          <path
            d="M17 12.5L36.5 24L17 35.5V12.5Z"
            fill={fill}
            stroke={fill}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
