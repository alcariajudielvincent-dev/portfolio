/**
 * Official full-color inline SVG logos for core & supporting technologies.
 * Stored locally (zero fragile external CDN requests) and crafted to read
 * cleanly inside both Light and Dark tiles.
 */

export function TechLogo({ logoKey, className = 'h-7 w-7' }) {
  const base = {
    viewBox: '0 0 48 48',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    'aria-hidden': true,
  };

  switch (logoKey) {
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

    case 'javascript':
      return (
        <svg {...base}>
          <rect x="4" y="4" width="40" height="40" rx="6" fill="#F7DF1E" />
          <path
            d="M24.2 33.4C24.2 37.3 21.9 39.2 18.5 39.2C15.6 39.2 13.8 37.7 12.9 35.8L16 33.9C16.6 35 17.2 35.9 18.4 35.9C19.6 35.9 20.4 35.4 20.4 33.5V21.5H24.2V33.4Z"
            fill="#1E2421"
          />
          <path
            d="M29.4 33.7C30.2 35 31.3 36 33.2 36C34.8 36 35.8 35.2 35.8 34.1C35.8 32.8 34.8 32.3 33.1 31.5L32.1 31.1C29.3 29.9 27.4 28.4 27.4 25.3C27.4 22.4 29.6 20.2 33.1 20.2C35.6 20.2 37.4 21.1 38.7 23.3L35.7 25.2C35 24 34.3 23.5 33.1 23.5C31.9 23.5 31.2 24.2 31.2 25.2C31.2 26.4 31.9 26.9 33.7 27.7L34.7 28.1C38 29.5 39.8 31 39.8 34.1C39.8 37.6 37 39.5 33.3 39.5C29.7 39.5 27.3 37.8 26.2 35.6L29.4 33.7Z"
            fill="#1E2421"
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
          <path
            d="M24 14.2L14.2 24L24 33.8L33.8 24L24 14.2Z"
            fill="#E382D5"
          />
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
          <path
            d="M6.5 38.5H27.2L41.5 24H20.5L6.5 38.5Z"
            fill="#2B84FF"
          />
          <path
            d="M20.5 24L31.2 24L27.2 38.5H16.4L20.5 24Z"
            fill="#004FCC"
            opacity="0.35"
          />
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
