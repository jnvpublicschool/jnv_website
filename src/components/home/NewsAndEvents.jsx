import { Calendar } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { EmptyState } from '../common/EmptyState';
import { NEWS_AND_EVENTS } from '../../data/events';

export function NewsAndEvents() {
  return (
    <section id="news-events" className="section-jnv bg-[var(--color-bg-light-blue)]">
      <ResponsiveContainer>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading label="WHAT'S HAPPENING" title="The Latest from JNV." />
        </div>

        <div className="mt-10">
          {NEWS_AND_EVENTS.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {NEWS_AND_EVENTS.map((event) => (
                <article
                  key={event.id}
                  className="rounded-[var(--radius-md)] bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden"
                >
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-secondary)]">
                      {event.category} • {event.date}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-[var(--color-primary)]">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                      {event.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Calendar}
              title="No Recent News or Events Published"
              description="Official school notices, events and updates will be displayed here once published by school administration."
            />
          )}
        </div>
      </ResponsiveContainer>
    </section>
  );
}

