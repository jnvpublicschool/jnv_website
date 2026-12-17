import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ResponsiveContainer } from './ResponsiveContainer';
import { useAdaptiveMotion } from '../../hooks/useAdaptiveMotion';
import { assetUrl } from '../../utils/assetUrl';

export function InnerPageHero({
  breadcrumbLabel,
  sectionLabel,
  title,
  supportingTitle,
  description,
  imageSrc = '/images/jnv-public-school-charthari-courtyard.png',
  imageAlt = 'J.N.V. Public School, Charthari campus',
}) {
  const { shouldReduceMotion, transition } = useAdaptiveMotion();

  return (
    <section
      aria-label={title}
      className="relative min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] flex items-center bg-[var(--color-primary)] text-white overflow-hidden"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={assetUrl(imageSrc)}
          alt={imageAlt}
          width={1672}
          height={941}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          style={{ width: '100%', height: '100%' }}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1c2e]/92 via-[#102a43]/80 to-[#102a43]/55" />
      </div>

      <ResponsiveContainer className="relative z-10 py-12 sm:py-16 lg:py-20">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
          className="max-w-3xl"
        >
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-[var(--color-accent)] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li aria-current="page" className="text-[var(--color-accent)] font-medium">
                {breadcrumbLabel}
              </li>
            </ol>
          </nav>

          {sectionLabel && (
            <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)] mb-3">
              {sectionLabel}
            </p>
          )}

          <h1
            className="font-bold leading-[1.1] tracking-[-0.025em] text-white"
            style={{ fontSize: 'clamp(1.875rem, 3.75vw, 4.5rem)' }}
          >
            {title}
          </h1>

          {supportingTitle && (
            <p
              className="mt-3 font-semibold text-slate-100 leading-snug"
              style={{ fontSize: 'var(--heading-sub)' }}
            >
              {supportingTitle}
            </p>
          )}

          {description && (
            <p className="mt-4 text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </motion.div>
      </ResponsiveContainer>
    </section>
  );
}

