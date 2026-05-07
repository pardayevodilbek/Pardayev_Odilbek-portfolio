import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const stats = [
    { value: '3-kurs', label: "TDIU talabasi" },
    { value: '10+', label: "Loyihalar" },
    { value: '8+', label: "Texnologiyalar" },
    { value: '100%', label: "Ishtiyoq" },
  ]

  return (
    <section id="about" ref={ref} style={{
      padding: '8rem 2rem',
      maxWidth: 1000,
      margin: '0 auto',
    }}>
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          color: 'var(--accent)',
          fontSize: '0.8rem',
          letterSpacing: '0.12em',
          marginBottom: '0.8rem',
        }}
      >
        01. Haqimda
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(2rem, 5vw, 3.2rem)',
          lineHeight: 1.1,
          marginBottom: '3rem',
          color: 'var(--text)',
        }}
      >
        Kod yozish —{' '}
        <span style={{
          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          mening tilim
        </span>
      </motion.h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: '1.2rem', fontSize: '0.98rem' }}>
            Men Pardayev Odilbek — TDIU universiteti, Raqamli iqtisodiyot
            fakultetining 3-kurs talabasiman. Hozirda frontend dasturlashni
            o'rganib bormoqdaman va React ekotizimida amaliy tajriba orttiryapman.
          </p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: '0.98rem' }}>
            Foydalanuvchi uchun qulay va chiroyli interfeys yaratish menga qiziq.
            Shadcn/UI, Tailwind CSS va Motion bilan har kuni yangi narsalar
            o'rganishda davom etyapman.
          </p>

          <div style={{ marginTop: '2rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            {['React', 'JavaScript', 'Tailwind CSS', 'Motion', 'Shadcn/UI', 'Vite'].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.35 + i * 0.07 }}
                style={{
                  padding: '0.35rem 0.9rem',
                  background: 'rgba(100,255,180,0.06)',
                  border: '1px solid rgba(100,255,180,0.15)',
                  borderRadius: '4px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.75rem',
                  color: 'var(--accent)',
                }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.1 }}
              whileHover={{ borderColor: 'rgba(100,255,180,0.35)', y: -3 }}
              style={{
                padding: '1.8rem 1.5rem',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                transition: 'border-color 0.2s, transform 0.2s',
              }}
            >
              <div style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: '2.4rem',
                color: 'var(--accent)',
                lineHeight: 1,
                marginBottom: '0.4rem',
              }}>
                {s.value}
              </div>
              <div style={{
                color: 'var(--muted)',
                fontSize: '0.82rem',
                fontFamily: "'DM Sans', sans-serif",
              }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
