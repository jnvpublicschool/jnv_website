import { useState } from 'react';
import { Camera } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { EmptyState } from '../common/EmptyState';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../../data/gallery';
import { assetUrl } from '../../utils/assetUrl';

export function CampusGallery() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="campus-life" className="section-jnv bg-[var(--color-bg-primary)]">
      <ResponsiveContainer>
        <SectionHeading
          label="CAMPUS LIFE"
          title="Little Moments. Lifelong Memories."
        />

        <div
          role="tablist"
          aria-label="Gallery categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-[var(--radius-full)] text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-primary-soft)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          {filtered.length > 0 ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {filtered.map((item) => (
                <figure
                  key={item.id}
                  className="break-inside-avoid rounded-[var(--radius-md)] overflow-hidden border border-[var(--color-border)]"
                >
                  <img
                    src={assetUrl(item.src)}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto"
                  />
                  {item.caption && (
                    <figcaption className="p-3 text-xs text-[var(--color-text-secondary)]">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Camera}
              title="Authorised Campus Photographs Pending"
              description="Approved photographs of school activities, educational excursions, classrooms and celebrations will appear here."
            />
          )}
        </div>
      </ResponsiveContainer>
    </section>
  );
}

