import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { Search, FileText, Sparkles, Sun } from 'lucide-react';

const STAGES = [
  {
    n: '01',
    icon: Search,
    title: 'Avaliação',
    sub: 'Onde tudo começa',
    desc: 'Uma conversa atenta sobre sua pele, sua rotina e o que você espera. Analisamos tipo, sensibilidade, histórico e prioridades para entender o ponto de partida — e para onde queremos caminhar juntos.',
    detail: 'Sem pressa, sem protocolo pronto. Aqui se decide o que realmente vale a pena para você.',
  },
  {
    n: '02',
    icon: FileText,
    title: 'Protocolo personalizado',
    sub: 'O plano que nasce de você',
    desc: 'Com o diagnóstico em mãos, desenhamos um protocolo sob medida: quais tecnologias, em qual ordem, com qual intervalo. Cada sessão tem um propósito dentro de uma jornada maior, com marcos claros de evolução.',
    detail: 'Você sabe exatamente o que será feito, por quê e quando esperar resultados.',
  },
  {
    n: '03',
    icon: Sparkles,
    title: 'Sessão',
    sub: 'O cuidado acontece',
    desc: 'No dia marcado, você se entrega ao tratamento em um ambiente preparado para o seu descanso. Tecnologia, técnica e toque se combinam enquanto você desacelera — a sessão é tão parte do cuidado quanto o resultado.',
    detail: 'Tempo reservado só seu. Sem fila, sem pressa, sem interrupções.',
  },
  {
    n: '04',
    icon: Sun,
    title: 'Resultado',
    sub: 'A luz que você vê',
    desc: 'Acompanhamos a evolução sessão a sessão, registrando o progresso e ajustando o que for preciso. O resultado não é um momento isolado — é uma curva de melhora que você aprende a reconhecer no espelho.',
    detail: 'E quando o protocolo termina, o cuidado continua: orientação de manutenção e acompanhamento.',
  },
];

export default function Process() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 26, restDelta: 0.001 });

  // Each stage occupies a quarter of the scroll
  const ranges = STAGES.map((_, i) => ({
    start: i / STAGES.length,
    end: (i + 1) / STAGES.length,
  }));

  const lineScale = useTransform(progress, [0, 1], [0, 1]);
  const glowY = useTransform(progress, [0, 1], reduced ? [0, 0] : ['-10%', '10%']);
  const glowOpacity = useTransform(progress, [0, 0.5, 1], [0.4, 0.8, 0.4]);

  return (
    <section
      id="processo"
      ref={ref}
      className="relative h-[280vh] bg-[#16140F] px-5 sm:px-8 lg:px-12 lg:h-[320vh]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2A2620] to-transparent" />

      <div className="sticky top-0 flex h-[80vh] items-center overflow-hidden">
        {/* Ambient glow that travels */}
        <motion.div
          aria-hidden
          style={{ y: glowY, opacity: glowOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,165,116,0.12)_0%,rgba(212,165,116,0)_60%)] blur-2xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          {/* Mobile-only compact eyebrow */}
          <div className="mb-6 lg:hidden">
            <span
              className="text-[11px] uppercase tracking-[0.3em] text-[#D4A574]"
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              04 — Jornada
            </span>
            <h2
              className="mt-3 text-[1.5rem] leading-tight text-[#F2EDE4]"
              style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
            >
              Do primeiro olhar à <span className="italic text-[#D4A574]">luz final</span>.
            </h2>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            {/* Left: label + progress + current number (desktop only) */}
            <div className="relative hidden lg:block">
              <span
                className="text-[11px] uppercase tracking-[0.3em] text-[#D4A574]"
                style={{ fontFamily: 'Sora, sans-serif' }}
              >
                04 — Jornada
              </span>
              <h2
                className="mt-5 text-[2rem] leading-tight text-[#F2EDE4] sm:text-[2.5rem]"
                style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
              >
                Do primeiro olhar
                <br />
                à <span className="italic text-[#D4A574]">luz final</span>.
              </h2>
              <p
                className="mt-5 max-w-md text-[14px] leading-relaxed text-[#A89F92]"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Quatro etapas que conduzem cada visita — da avaliação ao
                acompanhamento. Role para acompanhar a jornada completa.
              </p>

              {/* Progress rail */}
              <div className="mt-10 hidden items-start gap-4 sm:flex">
                <div className="relative h-48 w-px overflow-hidden bg-[#2A2620]">
                  <motion.div
                    style={{ scaleY: lineScale, transformOrigin: 'top' }}
                    className="absolute inset-0 w-px bg-gradient-to-b from-[#D4A574] to-[#C9876A]"
                  />
                </div>
                <ul className="flex flex-col justify-between gap-[2.1rem] py-0.5">
                  {STAGES.map((s, i) => (
                    <StageLabel key={s.n} index={i} progress={progress} ranges={ranges} label={s.title} num={s.n} reduced={reduced} />
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: crossfading stage panels */}
            <div className="relative min-h-[340px] sm:min-h-[380px]">
              {STAGES.map((s, i) => {
                const Icon = s.icon;
                return (
                  <StagePanel
                    key={s.n}
                    index={i}
                    progress={progress}
                    ranges={ranges}
                    reduced={reduced}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4A574]/30 bg-[#D4A574]/10 text-[#D4A574]">
                        <Icon size={20} strokeWidth={1.6} />
                      </span>
                      <span
                        className="text-[64px] leading-none text-[#2A2620]"
                        style={{ fontFamily: 'Fraunces, serif', fontWeight: 300 }}
                      >
                        {s.n}
                      </span>
                    </div>
                    <p
                      className="mt-6 text-[12px] uppercase tracking-[0.25em] text-[#D4A574]"
                      style={{ fontFamily: 'Sora, sans-serif' }}
                    >
                      {s.sub}
                    </p>
                    <h3
                      className="mt-2 text-[1.75rem] leading-tight text-[#F2EDE4] sm:text-[2.25rem]"
                      style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
                    >
                      {s.title}
                    </h3>
                    <p
                      className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#A89F92]"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {s.desc}
                    </p>
                    <p
                      className="mt-5 max-w-lg border-l-2 border-[#D4A574]/40 pl-4 text-[14px] italic leading-relaxed text-[#F2EDE4]/80"
                      style={{ fontFamily: 'Fraunces, serif', fontWeight: 300 }}
                    >
                      {s.detail}
                    </p>
                  </StagePanel>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StageLabel({
  index,
  progress,
  ranges,
  label,
  num,
  reduced,
}: {
  index: number;
  progress: ReturnType<typeof useSpring>;
  ranges: { start: number; end: number }[];
  label: string;
  num: string;
  reduced: boolean | null;
}) {
  const { start, end } = ranges[index];
  const opacity = useTransform(
    progress,
    [start - 0.08, start + 0.05, end, end + 0.08],
    reduced ? [1, 1, 1, 1] : [0.35, 1, 1, 0.35]
  );
  const color = useTransform(opacity, [0.35, 1], ['#A89F92', '#F2EDE4']);
  return (
    <li className="flex items-center gap-3">
      <motion.span style={{ opacity, fontFamily: 'Sora, sans-serif' }} className="text-[11px]">
        {num}
      </motion.span>
      <motion.span style={{ opacity, color, fontFamily: 'Inter, sans-serif' }} className="text-[13px]">
        {label}
      </motion.span>
    </li>
  );
}

function StagePanel({
  index,
  progress,
  ranges,
  reduced,
  children,
}: {
  index: number;
  progress: ReturnType<typeof useSpring>;
  ranges: { start: number; end: number }[];
  reduced: boolean | null;
  children: React.ReactNode;
}) {
  const { start, end } = ranges[index];
  // Fade in slightly before, hold, fade out slightly after
  const opacity = useTransform(
    progress,
    [start - 0.02, start + 0.06, end - 0.06, end + 0.02],
    reduced ? [1, 1, 1, 1] : [0, 1, 1, 0]
  );
  const y = useTransform(progress, [start, end], reduced ? [0, 0] : [24, -24]);
  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col justify-center"
    >
      {children}
    </motion.div>
  );
}
