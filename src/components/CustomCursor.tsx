import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export default function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<'default' | 'hover' | 'press'>('default');

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (reduced) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;
    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement;
      const interactive = t.closest('a, button, [data-cursor="hover"], input, textarea, select, label');
      setVariant(interactive ? 'hover' : 'default');
    };
    const down = () => setVariant('press');
    const up = () => setVariant('default');
    const leave = () => { x.set(-100); y.set(-100); };

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    document.addEventListener('mouseleave', leave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.removeEventListener('mouseleave', leave);
    };
  }, [reduced, x, y]);

  if (!enabled) return null;

  const size = variant === 'hover' ? 56 : variant === 'press' ? 28 : 14;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[80] mix-blend-screen"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className="rounded-full"
        style={{
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
          background:
            variant === 'hover'
              ? 'radial-gradient(circle, rgba(212,165,116,0.35) 0%, rgba(212,165,116,0) 70%)'
              : 'radial-gradient(circle, rgba(212,165,116,0.55) 0%, rgba(212,165,116,0) 70%)',
          border: variant === 'hover' ? '1px solid rgba(212,165,116,0.5)' : '1px solid rgba(212,165,116,0.25)',
        }}
        animate={{ scale: variant === 'press' ? 0.8 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />
    </motion.div>
  );
}
