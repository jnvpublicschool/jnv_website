import { Bell, ArrowRight } from 'lucide-react';
import { ANNOUNCEMENTS } from '../../data/announcements';
import { ResponsiveContainer } from '../common/ResponsiveContainer';

export function AnnouncementBar() {
  const hasAnnouncements = ANNOUNCEMENTS.length > 0;
  const latest = hasAnnouncements ? ANNOUNCEMENTS[0] : null;

  return (
    <section
      id="announcements"
      aria-label="Latest Announcements"
      className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)]"
    >
      <ResponsiveContainer className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-sm)] bg-[var(--color-secondary)] text-white text-xs font-semibold uppercase tracking-wider shrink-0">
            <Bell className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Latest Announcements</span>
          </span>

          {hasAnnouncements ? (
            <p className="text-sm text-[var(--color-text-primary)] truncate">
              <span className="font-medium">{latest.title}</span>
              {latest.date && (
                <span className="ml-2 text-xs text-[var(--color-text-muted)]">
                  ({latest.date})
                </span>
              )}
            </p>
          ) : (
            <p className="text-sm text-[var(--color-text-muted)]">
              No active notices at this time. Official school announcements will appear here.
            </p>
          )}
        </div>

        <a
          href="#news-events"
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors shrink-0"
        >
          <span>View All Notices</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </ResponsiveContainer>
    </section>
  );
}

