import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Leaf, Sun, Coffee } from 'lucide-react';

const IMG_URL =
  'https://images.pexels.com/photos/27165074/pexels-photo-27165074.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export default function Experience() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : ['-8%', '8%']);
  const overlayY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : ['10%', '-10%']);

  return (
    <section id="experiencia" ref={ref} className="relative overflow-hidden bg-[#0E0D0B] py-24 sm:py-32 lg:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2A2620] to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
            className="relative order-2 overflow-hidden rounded-3xl border border-[#2A2620] lg:order-1"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
              <motion.img
                src={IMG_URL}
                alt="Interior elegante e espaçoso de salão com móveis sofisticados e vegetação."
                loading="lazy"
                style={{ y: imgY }}
                className="absolute inset-0 h-[116%] w-full object-cover"
              />
              {/* Warm overlay to match palette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B] via-[#0E0D0B]/30 to-transparent" />
              <div className="absolute inset-0 bg-[#D4A574]/8 mix-blend-overlay" />
              {/* Floating caption */}
              <motion.div
                style={{ y: overlayY }}
                className="absolute bottom-5 left-5 right-5 rounded-2xl border border-[#F2EDE4]/15 bg-[#0E0D0B]/70 p-5 backdrop-blur-md"
              >
                <p
                  className="text-[13px] leading-relaxed text-[#F2EDE4]/90"
                  style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
                >
                  Um espaço pensado para desacelerar — entre a luz suave, o silêncio
                  acolhedor e o cuidado que começa antes do tratamento.
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.5 }}
              className="text-[11px] uppercase tracking-[0.3em] text-[#D4A574]"
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              05 — O espaço
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-5 text-[2rem] leading-tight text-[#F2EDE4] sm:text-[2.5rem]"
              style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
            >
              Um ambiente que{' '}
              <span className="italic text-[#D4A574]">cuida antes</span>{' '}
              de você chegar.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#A89F92]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              A atmosfera é parte do tratamento. Desde a recepção até a sala de
              procedimento, cada detalhe foi pensado para que você desacelere —
              luz na medida certa, temperatura agradável, sons suaves e o tempo
              que parece se dilatar enquanto a pele recebe o cuidado.
            </motion.p>

            <div className="mt-10 flex flex-col gap-5">
              {[
                { icon: Sun, t: 'Luz e climatização', d: 'Ambiente preparado para conforto em qualquer estação.' },
                { icon: Leaf, t: 'Toques naturais', d: 'Vegetação e materiais que acalmam o olhar.' },
                { icon: Coffee, t: 'Recepção acolhedora', d: 'Um espaço para chegar, respirar e começar a relaxar.' },
              ].map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.t}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
                    className="flex items-start gap-4"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4A574]/25 bg-[#D4A574]/8 text-[#D4A574]">
                      <Icon size={17} strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3
                        className="text-[16px] text-[#F2EDE4]"
                        style={{ fontFamily: 'Fraunces, serif', fontWeight: 500 }}
                      >
                        {f.t}
                      </h3>
                      <p
                        className="mt-1 text-[14px] leading-relaxed text-[#A89F92]"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {f.d}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Photo credit as sibling of the main container */}
      <div className="relative z-10 mx-auto mt-16 max-w-2xl w-full px-4">
        <p
          className="text-center text-[12px] text-[#A89F92]/70"
          style={{ fontFamily: 'Sora, sans-serif' }}
        >
          Fotografia de{' '}
          <a
            href="https://www.pexels.com/@wilcle-nunes-38713774"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D4A574]/80 underline-offset-2 transition-colors hover:text-[#D4A574] hover:underline"
          >
            Wilcle Nunes
          </a>{' '}
          · Pexels
        </p>
      </div>
    </section>
  );
}
