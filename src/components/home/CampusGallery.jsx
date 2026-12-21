import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../../data/gallery';

export function CampusGallery({ showHeading = true }) {
  const [activeCategory, setActiveCategory] = useState('All Photos');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const availableCategories = GALLERY_CATEGORIES.filter(
    (cat) => cat === 'All Photos' || GALLERY_ITEMS.some((item) => item.category === cat)
  );

  const filtered =
    activeCategory === 'All Photos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filtered.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filtered.length]);

  const activePhoto = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="campus-life" className="section-jnv bg-[var(--color-bg-primary)]">
      <ResponsiveContainer>
        {showHeading && (
          <SectionHeading
            label="CAMPUS LIFE"
            title="Little Moments. Lifelong Memories."
          />
        )}

        {/* Horizontally scrollable category filter bar on mobile */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className={`${showHeading ? 'mt-8' : ''} flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar`}
        >
          {availableCategories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`shrink-0 px-4 py-2 rounded-[var(--radius-full)] text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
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

        {/* Curated Editorial Masonry Grid (2 columns on mobile, 3 on desktop) */}
        <div className="mt-8 columns-2 lg:columns-3 gap-3 sm:gap-[var(--grid-gap)] space-y-3 sm:space-y-[var(--grid-gap)]">
          {filtered.map((item, idx) => (
            <figure
              key={item.id}
              className="break-inside-avoid group relative rounded-[var(--radius-md)] overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-[var(--shadow-sm)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${item.alt}`}
                className="block w-full text-left cursor-pointer focus-visible:outline-none"
              >
                <div
                  className="relative overflow-hidden"
                  style={{
                    aspectRatio: item.orientation === 'portrait' ? '4 / 5' : '4 / 3',
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading={idx < 6 ? 'eager' : 'lazy'}
                    decoding="async"
                    style={{ width: '100%', height: '100%' }}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="
                    absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300
                    flex items-end justify-between p-4
                  ">
                    <span className="text-xs font-medium text-white bg-black/50 px-2.5 py-1 rounded-[var(--radius-sm)]">
                      {item.category}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white/90 text-[var(--color-primary)] flex items-center justify-center">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            </figure>
          ))}
        </div>
      </ResponsiveContainer>

      {/* Accessible Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          className="fixed inset-0 z-[var(--z-modal)] bg-slate-950/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="touch-target fixed top-4 right-4 z-10 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
            }
            aria-label="Previous photo"
            className="touch-target fixed left-3 sm:left-6 z-10 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="max-w-5xl max-h-[85vh] flex flex-col items-center">
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[75vh] w-auto max-w-full object-contain rounded-[var(--radius-md)]"
            />
            <p className="mt-3 text-xs sm:text-sm text-slate-300 text-center">
              {activePhoto.category} • {lightboxIndex + 1} / {filtered.length}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setLightboxIndex((prev) => (prev + 1) % filtered.length)}
            aria-label="Next photo"
            className="touch-target fixed right-3 sm:right-6 z-10 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
