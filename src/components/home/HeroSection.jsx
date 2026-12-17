import { useEffect, useState } from 'react';
import { ArrowRight, Compass, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '../common/Button';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { useAdaptiveMotion } from '../../hooks/useAdaptiveMotion';
import { assetUrl } from '../../utils/assetUrl';

const HERO_SLIDES = [
  {
    src: '/images/jnv-public-school-charthari-assembly.webp',
    alt: 'Morning school assembly and students at J.N.V. Public School, Charthari',
    width: 1672,
    height: 941,
    eyebrow: 'J.N.V. Public School, Charthari • Since 2011',
    titleLine1: 'Rooted in Values.',
    titleLine2: 'Growing Towards Tomorrow.',
    description:
      'At J.N.V. Public School, we believe education is more than acquiring knowledge. It is about nurturing curiosity, building character and creating meaningful opportunities for every child.',
  },
  {
    src: '/images/jnv-public-school-tricolor-assembly.png',
    alt: 'Indian school assembly with tricolor flags at J.N.V. Public School, Charthari',
    width: 1672,
    height: 941,
    eyebrow: 'Pride, Discipline & Unity',
    titleLine1: 'Inspiring Patriotism.',
    titleLine2: 'Building Responsible Citizens.',
    description:
      'Morning assemblies and national celebrations cultivate respect, unity and a strong sense of civic responsibility among our students.',
  },
  {
    src: '/images/jnv-public-school-bus-fleet.png',
    alt: 'J.N.V. Public School bus fleet for student transport in Charthari',
    width: 1671,
    height: 941,
    eyebrow: 'Student Welfare Initiative',
    titleLine1: 'Safe School Transport.',
    titleLine2: '10 Months Fee Only.',
    description:
      'Dedicated school van facilities with transportation fees charged for only ten months of the year to support every family.',
  },
  {
    src: '/images/jnv-public-school-flag-salute.png',
    alt: 'Students participating in morning assembly flag salute at J.N.V. Public School',
    width: 1672,
    height: 941,
    eyebrow: 'Character & Leadership',
    titleLine1: 'Discipline in Action.',
    titleLine2: 'Confidence for Life.',
    description:
      'Guided by the heritage of Pandit Janardan Nath Tripathi, we nurture integrity, respect and purposeful learning every day.',
  },
  {
    src: '/images/jnv-public-school-charthari-courtyard.png',
    alt: 'Sunny school courtyard life at J.N.V. Public School, Charthari',
    width: 1672,
    height: 941,
    eyebrow: 'Campus Life at Charthari',
    titleLine1: 'A Welcoming Space.',
    titleLine2: 'Where Curiosity Thrives.',
    description:
      'An environment that cares—combining joyful learning, free emergency medical support on campus and annual educational excursions.',
  },
  {
    src: '/images/jnv-public-school-classroom.png',
    alt: 'Classroom group portrait of students at J.N.V. Public School, Charthari',
    width: 1672,
    height: 941,
    eyebrow: 'Education & Social Welfare',
    titleLine1: 'Every Child Matters.',
    titleLine2: 'Every Future Counts.',
    description:
      'With a one-time admission fee and ten-month school fees, we keep quality education accessible and supportive for families.',
  },
  {
    src: '/images/jnv-public-school-charthari-campus.png',
    alt: 'Campus view of J.N.V. Public School, Charthari, Siddharthnagar',
    width: 1774,
    height: 887,
    eyebrow: 'Established 3 June 2011',
    titleLine1: 'A Legacy of Knowledge.',
    titleLine2: 'A Commitment to Care.',
    description:
      'Recognised in 2014, Janardan Nath Vaidya Junior High School continues its journey of education and service to society.',
  },
];

export function HeroSection({ onOpenEnquiry }) {
  const { shouldReduceMotion } = useAdaptiveMotion();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const hasMultipleSlides = HERO_SLIDES.length > 1;
  const activeSlide = HERO_SLIDES[currentSlide];

  useEffect(() => {
    if (!hasMultipleSlides || isPaused || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [hasMultipleSlides, isPaused, shouldReduceMotion]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      aria-label="Welcome to J.N.V. Public School"
      className="relative hero-min-height flex items-center bg-[var(--color-primary)] text-white overflow-hidden"
    >
      {/* Background Slider */}
      <div className="absolute inset-0" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img
            key={activeSlide.src}
            src={assetUrl(activeSlide.src)}
            alt={activeSlide.alt}
            width={activeSlide.width}
            height={activeSlide.height}
            loading="eager"
            decoding={currentSlide === 0 ? 'sync' : 'async'}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            fetchPriority="high"
            style={{ width: '100%', height: '100%' }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1c2e]/90 via-[#102a43]/70 to-[#102a43]/35" />
      </div>

      <ResponsiveContainer className="relative z-10 pt-14 pb-24 sm:py-20 lg:py-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.src}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)] mb-5">
              <span className="w-6 h-[2px] bg-[var(--color-accent)]" aria-hidden="true" />
              {activeSlide.eyebrow}
            </p>

            <h1
              className="font-bold leading-[1.08] tracking-[-0.025em] text-white"
              style={{ fontSize: 'var(--heading-hero)' }}
            >
              {activeSlide.titleLine1}
              <br />
              {activeSlide.titleLine2}
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-200 leading-relaxed max-w-2xl">
              {activeSlide.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button variant="accent" onClick={onOpenEnquiry}>
                <span>Explore Admissions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button variant="outline-inverse" href="#about">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Discover Our School</span>
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </ResponsiveContainer>

      {/* Slider Controls */}
      {hasMultipleSlides && (
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="touch-target inline-flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white border border-white/20 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
            className="touch-target inline-flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white border border-white/20 cursor-pointer"
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="touch-target inline-flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white border border-white/20 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
