import { motion } from 'framer-motion';
import { useAdaptiveMotion } from '../../hooks/useAdaptiveMotion';

export function AdaptiveMotion({
  children,
  className = '',
  delay = 0,
  yOffset = 20,
  as = 'div',
}) {
  const { shouldReduceMotion, isSimplified, transition, viewportOnce } = useAdaptiveMotion();
  const Component = motion[as] || motion.div;

  if (shouldReduceMotion) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: isSimplified ? 8 : yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ ...transition, delay }}
    >
      {children}
    </Component>
  );
}

