import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Mariana Lopes',
    initials: 'ML',
    rating: 5,
    text: 'Saí da primeira sessão já notando diferença no viço da pele. O atendimento é atencioso do começo ao fim e o ambiente é um abraço. Virei cliente.',
  },
  {
    name: 'Patrícia Andrade',
    initials: 'PA',
    rating: 5,
    text: 'A avaliação inicial mudou tudo. Pela primeira vez senti que alguém realmente olhou para a minha pele antes de indicar qualquer coisa. Resultado apareceu nas semanas seguintes.',
  },
  {
    name: 'Juliana Reis',
    initials: 'JR',
    rating: 4,
    text: 'Ambiente tranquilo, sem pressa, profissional que explica cada etapa. Minha textura melhorou muito após o protocolo de renovação. Recomendo demais.',
  },
  {
    name: 'Camila Ferreira',
    initials: 'CF',
    rating: 5,
    text: 'Já fiz tratamento em vários lugares e aqui foi o que mais me senti ouvida. O acompanhamento entre as sessões faz toda a diferença — não é só vender procedimento.',
  },
  {
    name: 'Renata Souza',
    initials: 'RS',
    rating: 5,
    text: 'A drenagem linfática é maravilhosa. Saio leve, descansada. E o cuidado com cada detalhe, da recepção ao pós-sessão, é impecável.',
  },
];

export default function Testimonials() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | null>(null);
  const count = REVIEWS.length;

  const go = (n: number) => setIndex((p) => (n + count) % count);
  const next = () => go(index + 1);
  const prev = () => go(index - 1);

  useEffect(() => {
    if (paused || reduced) return;
    timer.current = window.setInterval(() => {
      setIndex((p) => (p + 1) % count);
    }, 5500);
    return () => { if (timer.current) window.clearInterval(timer.current); };
  }, [paused, reduced, count]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
  };

  const r = REVIEWS[index];

  return (
    <section
      id="depoimentos"
      className="relative overflow-hidden bg-[#16140F] py-24 sm:py-32 lg:py-40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2A2620] to-transparent" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/4 top-1/3 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,165,116,0.08)_0%,rgba(212,165,116,0)_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 text-center sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.5 }}
            className="text-[11px] uppercase tracking-[0.3em] text-[#D4A574]"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            06 — Avaliações
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mx-auto mt-5 max-w-2xl w-full text-[2rem] leading-tight text-[#F2EDE4] sm:text-[2.75rem]"
            style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
          >
            Quem cuidou da pele aqui{' '}
            <span className="italic text-[#D4A574]">conta</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-5 max-w-xl w-full text-[14px] leading-relaxed text-[#A89F92]"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Avaliações ilustrativas, representativas da experiência de clientes
            de estética avançada. Exemplos para você sentir o tom do cuidado.
          </motion.p>
        </div>

        {/* Carousel */}
        <div
          className="relative mx-auto max-w-3xl"
          role="region"
          aria-roledescription="carrossel"
          aria-label="Avaliações de clientes"
          onKeyDown={onKeyDown}
          tabIndex={0}
        >
          <div className="relative min-h-[280px] sm:min-h-[240px]">
            <Quote
              aria-hidden
              className="absolute -top-4 left-0 text-[#D4A574]/20"
              size={56}
              strokeWidth={1}
            />
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
                className="relative pl-2 sm:pl-12"
              >
                <div className="flex items-center gap-1" aria-label={`${r.rating} de 5 estrelas`}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < r.rating ? 'fill-[#D4A574] text-[#D4A574]' : 'fill-[#2A2620] text-[#2A2620]'}
                      strokeWidth={0}
                    />
                  ))}
                </div>
                <p
                  className="mt-5 text-[18px] leading-relaxed text-[#F2EDE4] sm:text-[22px] sm:leading-relaxed"
                  style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
                >
                  “{r.text}”
                </p>
                <footer className="mt-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4A574]/30 bg-[#D4A574]/10 text-[13px] font-medium text-[#D4A574]" style={{ fontFamily: 'Sora, sans-serif' }}>
                    {r.initials}
                  </span>
                  <span className="text-[14px] text-[#F2EDE4]" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>
                    {r.name}
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-between pl-2 sm:pl-12">
            <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar avaliação">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Avaliação ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: i === index ? 24 : 8,
                    backgroundColor: i === index ? '#D4A574' : '#2A2620',
                    color: i === index ? '#1A130A' : '#F2EDE4',
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                aria-label="Avaliação anterior"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A574]/50 text-[#F2EDE4] transition-colors hover:border-[#D4A574]/70 hover:bg-[#1E1B14]"
              >
                <ChevronLeft size={18} strokeWidth={1.6} />
              </button>
              <button
                onClick={next}
                aria-label="Próxima avaliação"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A574]/50 text-[#F2EDE4] transition-colors hover:border-[#D4A574]/70 hover:bg-[#1E1B14]"
              >
                <ChevronRight size={18} strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
