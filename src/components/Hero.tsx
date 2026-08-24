import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { MessageCircle, ArrowRight, Star } from 'lucide-react';

const WHATSAPP = 'https://wa.me/5512997860329';

export default function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const glowY1 = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 120]);
  const glowY2 = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -90]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '10%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduced ? 1 : 0]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section
      id="topo"
      ref={ref}
      className="relative flex min-h-[calc(100svh-5.25rem)] items-center overflow-hidden px-5 pt-4 pb-12 sm:px-8 sm:pt-12 sm:pb-16 lg:px-12"
    >
      {/* Ambient glow blobs */}
      <motion.div
        aria-hidden
        style={{ y: glowY1 }}
        className="pointer-events-none absolute -left-32 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(212,165,116,0.18)_0%,rgba(212,165,116,0)_65%)] blur-2xl"
      />
      <motion.div
        aria-hidden
        style={{ y: glowY2 }}
        className="pointer-events-none absolute -right-24 bottom-0 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(201,135,106,0.14)_0%,rgba(201,135,106,0)_65%)] blur-2xl"
      />
      {/* Subtle grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(242,237,228,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(242,237,228,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-5xl text-center"
      >
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Eyebrow */}
          <motion.div variants={item} className="mb-5 flex justify-center sm:mb-6">
            <span
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A574]/30 bg-[#D4A574]/8 px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-[#D4A574] sm:text-[11px]"
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4A574]" />
              Estética Avançada
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={item}
            className="mx-auto max-w-4xl text-balance text-[2rem] leading-[1.05] tracking-tight text-[#F2EDE4] sm:text-[3rem] md:text-[3.25rem] lg:text-[3.75rem]"
            style={{ fontFamily: 'Fraunces, serif', fontWeight: 400, fontVariationSettings: "'opsz' 120" }}
          >
            Sua pele, na sua
            <br className="hidden sm:block" />{' '}
            <span className="italic text-[#D4A574]" style={{ fontWeight: 300 }}>melhor luz</span>.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={item}
            className="mx-auto mt-4 max-w-xl w-full text-[15px] leading-relaxed text-[#A89F92] sm:mt-6 sm:text-[17px]"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Tratamentos estéticos que unem tecnologia, técnica e cuidado autoral —
            para uma pele que revela o melhor de você, com resultado visível e duradouro.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="mt-5 flex flex-row items-center justify-center gap-3 sm:mt-8 sm:gap-4"
          >
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#D4A574] px-5 py-3 text-[13px] font-semibold text-[#1A130A] transition-all duration-300 hover:bg-[#E0B683] hover:shadow-[0_0_28px_rgba(212,165,116,0.4)] sm:px-7 sm:py-3.5 sm:text-[15px]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <MessageCircle size={16} strokeWidth={2} />
              Agendar avaliação
              <ArrowRight size={15} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#F2EDE4]/60 bg-[#1E1B14] px-5 py-3 text-[13px] font-medium text-[#F2EDE4] backdrop-blur-sm transition-all duration-300 hover:border-[#D4A574]/60 hover:bg-[#2A2620] sm:px-7 sm:py-3.5 sm:text-[15px]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Ver tratamentos
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={item}
            className="mt-8 hidden items-center justify-center gap-3 sm:flex"
          >
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-[#D4A574] text-[#D4A574]" strokeWidth={0} />
              ))}
            </div>
            <span className="text-[12px] text-[#A89F92]" style={{ fontFamily: 'Sora, sans-serif' }}>
              Avaliações de clientes · São José dos Campos
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom fade into next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-b from-transparent to-[#0E0D0B]"
      />
    </section>
  );
}
