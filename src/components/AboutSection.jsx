import { motion } from 'framer-motion';
import { profile } from '../data/profile';

const ease = [0.22, 1, 0.36, 1];

export default function AboutSection() {
  const infoItems = [
    { label: 'Name', value: profile.fullName },
    { label: 'Role', value: profile.roleBadge },
    { label: 'From', value: profile.location },
    profile.email?.trim()
      ? { label: 'Email', value: profile.email, href: `mailto:${profile.email}` }
      : { label: 'Company', value: profile.companyShort },
  ];

  return (
    <section
      id="about"
      className="bg-studio-tint scroll-mt-20 border-y border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Centered Clean White About Card matching TOM.DEV */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease }}
          style={{ boxShadow: 'var(--shadow-card)' }}
          className="mx-auto max-w-4xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10 text-center sm:px-10 sm:py-12"
        >
          <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            About Me
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-[1.7] text-[var(--text-secondary)]">
            {profile.aboutBio}
          </p>

          {/* 4-Column Floating Info Strip inside the About Card */}
          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-5 md:grid-cols-4 md:gap-5">
            {infoItems.map((item) => (
              <div key={item.label} className="min-w-0 text-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-[var(--text-muted)]">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-1 block truncate text-xs font-semibold text-[var(--accent)] hover:underline sm:text-sm"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-1 truncate text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
