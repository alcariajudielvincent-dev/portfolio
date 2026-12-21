// DIEL.DEV mark — 17D "Stickers"
// Stickers use currentColor, so the mark follows your text colour in light and dark mode.
// Usage: <DielMark size={24} /> or <DielMark className="text-white" accent="#7AA2E3" />

export default function DielMark({
  size = 24,
  accent = '#2F5D9B',
  title = 'DIEL.DEV',
  ...props
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 30 30"
      fill="currentColor"
      role="img"
      aria-label={title}
      {...props}
    >
      <rect x="0.7" y="0.7" width="8.6" height="8.6" rx="1.4" />
      <rect x="10.7" y="0.7" width="8.6" height="8.6" rx="1.4" />
      <path d="M20.7 0.7A8.6 8.6 0 0 1 29.3 9.3H22.1A1.4 1.4 0 0 1 20.7 7.9Z" />
      <rect x="0.7" y="10.7" width="8.6" height="8.6" rx="1.4" />
      <rect x="10.7" y="10.7" width="8.6" height="8.6" rx="1.4" fill={accent} />
      <rect x="20.7" y="10.7" width="8.6" height="8.6" rx="1.4" />
      <rect x="0.7" y="20.7" width="8.6" height="8.6" rx="1.4" />
      <rect x="10.7" y="20.7" width="8.6" height="8.6" rx="1.4" />
      <path d="M20.7 22.1A1.4 1.4 0 0 1 22.1 20.7H29.3A8.6 8.6 0 0 1 20.7 29.3Z" />
    </svg>
  );
}
