import { useState } from 'react';

export default function ProjectPreview({
  type = 'default',
  image = '',
  title = '',
}) {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]">
        <img
          src={image}
          alt={title ? `${title} preview` : 'Project preview'}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (type === 'request-dashboard') {
    const rows = [
      { id: 'REQ-104', label: 'Access Request', status: 'Submitted' },
      { id: 'REQ-103', label: 'List Schema Update', status: 'In Review' },
      { id: 'REQ-102', label: 'Approval Flow', status: 'Approved' },
      { id: 'REQ-101', label: 'Monthly Export', status: 'Exported' },
    ];

    return (
      <div
        aria-hidden="true"
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5 sm:p-4"
      >
        <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
          {/* Mockup Header */}
          <div className="flex items-center justify-between border-b border-[var(--border)] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span className="font-mono text-[10px] font-medium text-[var(--text-primary)]">
                Request Queue
              </span>
            </div>
            <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[9px] font-medium text-[var(--accent)]">
              Export .xlsx
            </span>
          </div>

          {/* Queue Rows */}
          <div className="flex-1 divide-y divide-[var(--border)]">
            {rows.map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between gap-2 px-3 py-1.5 text-[11px]"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="shrink-0 font-mono text-[9px] text-[var(--text-muted)]">
                    {row.id}
                  </span>
                  <span className="truncate font-medium text-[var(--text-primary)]">
                    {row.label}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-[9px] text-[var(--accent)]">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
          <span>Conceptual Preview</span>
          <span>Power Apps · SharePoint</span>
        </div>
      </div>
    );
  }

  if (type === 'bittrack-ui') {
    const logs = [
      { day: 'APR 14', span: '08:00 – 17:00', hrs: '8.0h' },
      { day: 'APR 15', span: '08:00 – 17:00', hrs: '8.0h' },
      { day: 'APR 16', span: '08:00 – 17:00', hrs: '8.0h' },
    ];

    return (
      <div
        aria-hidden="true"
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5 sm:p-4"
      >
        <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
          <div className="border-b border-[var(--border)] px-3 py-2.5">
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="text-[var(--text-muted)]">OJT HOURS</span>
              <span className="font-medium text-[var(--text-primary)]">420 / 600 hrs</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
              <div className="h-full w-[70%] rounded-full bg-[var(--accent)]" />
            </div>
          </div>

          <div className="flex-1 divide-y divide-[var(--border)]">
            {logs.map((log) => (
              <div
                key={log.day}
                className="flex items-center justify-between gap-2 px-3 py-1.5 font-mono text-[10px]"
              >
                <span className="font-medium text-[var(--text-primary)]">{log.day}</span>
                <span className="truncate text-[var(--text-muted)]">{log.span}</span>
                <span className="font-medium text-[var(--accent)]">{log.hrs}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
          <span>Conceptual Preview</span>
          <span>React · Tailwind CSS</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex aspect-[16/10] w-full items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]"
    >
      <span className="font-mono text-xs text-[var(--text-muted)]">Project Preview</span>
    </div>
  );
}
