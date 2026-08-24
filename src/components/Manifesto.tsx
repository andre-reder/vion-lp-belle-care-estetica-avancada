import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'framer-motion';

const STATEMENT =
  'Acreditamos que cada pele carrega uma história — e que o cuidado certo revela o que ela tem de mais bonito.';

const WORDS = STATEMENT.split(' ');

function Word({
  word,
  index,
  progress,
  reduced,
}: {
  word: string;
  index: number;
  progress: MotionValue<number>;
  reduced: boolean | null;
}) {
  const start = index / WORDS.length;
  const end = start + 1 / WORDS.length;
  const opacity = useTransform(progress, [start, end], reduced ? [1, 1] : [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="text-[#F2EDE4]">
      {word}{' '}
    </motion.span>
  );
}

export default function Manifesto() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.45'],
  });

  return (
    <section id="manifesto" className="relative overflow-hidden bg-[#0E0D0B] py-24 sm:py-32 lg:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2A2620] to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Left: label + intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <span
              className="text-[11px] uppercase tracking-[0.3em] text-[#D4A574]"
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              01 — Filosofia
            </span>
            <h2
              className="mt-5 text-[1.75rem] leading-tight text-[#F2EDE4] sm:text-[2rem]"
              style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
            >
              Mais que tratamento, uma conversa sobre você.
            </h2>
            <p
              className="mt-5 max-w-md text-[15px] leading-relaxed text-[#A89F92]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              A estética avançada deixou de ser sobre esconder. Hoje é sobre revelar —
              a firmeza, o viço, a luz que mora na sua pele quando ela está saudável.
              Nosso trabalho começa ouvindo o que sua pele precisa e termina quando
              você se reconhece no espelho com orgulho.
            </p>
          </motion.div>

          {/* Right: scroll-revealed statement */}
          <div ref={ref} className="relative">
            <motion.p
              className="text-[1.5rem] leading-[1.35] tracking-tight sm:text-[2rem] md:text-[2.4rem] md:leading-[1.3]"
              style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
              initial={{ opacity: 1 }}
            >
              {WORDS.map((word, i) => (
                <Word key={i} word={word} index={i} progress={scrollYProgress} reduced={reduced} />
              ))}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-12 grid gap-0.5 overflow-hidden rounded-2xl border border-[#2A2620] sm:grid-cols-3"
            >
              {[
                { k: 'Tecnologia', v: 'Aparelhos de última geração, protocolos baseados em evidência.' },
                { k: 'Personalização', v: 'Cada protocolo nasce de uma avaliação detalhada da sua pele.' },
                { k: 'Cuidado', v: 'Acompanhamento contínuo, não apenas a sessão isolada.' },
              ].map((p) => (
                <div key={p.k} className="bg-[#16140F] p-6">
                  <span
                    className="text-[11px] uppercase tracking-[0.2em] text-[#D4A574]"
                    style={{ fontFamily: 'Sora, sans-serif' }}
                  >
                    {p.k}
                  </span>
                  <p
                    className="mt-3 text-[14px] leading-relaxed text-[#A89F92]"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {p.v}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
