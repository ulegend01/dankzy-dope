import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { ContractAddress } from '../components/ui/ContractAddress'
import { LINKS } from '../constants/site'

export function Hero() {
  const prefersReducedMotion = useReducedMotion()

  // Slow vertical drift for coin — disabled on reduced-motion
  const coinAnimation = prefersReducedMotion
    ? {}
    : {
        y: [0, -6, 0],
        transition: {
          duration: 5.5,
          ease: 'easeInOut' as const,
          repeat: Infinity,
          repeatType: 'loop' as const,
        },
      }

  return (
    <section
      id="hero"
      aria-label="Dankzy's Dopehouse introduction"
      style={{
        position: 'relative',
        minHeight: 'min(85svh, 800px)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* ── Background image ─────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/hero-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* ── Dark overlay ─────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(105deg, rgba(5,7,5,0.87) 0%, rgba(5,7,5,0.72) 55%, rgba(5,7,5,0.48) 100%)',
        }}
      />

      {/* ── Bottom fade to site background ───── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 'clamp(80px, 12vh, 160px)',
          background: 'linear-gradient(to bottom, transparent, var(--bg-base))',
        }}
      />

      {/* ── Green smoke decorative transition ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '-5%',
          right: '-5%',
          width: 'min(600px, 60vw)',
          height: 'min(600px, 60vh)',
          backgroundImage: 'url(/green-smoke.png)',
          backgroundSize: 'contain',
          backgroundPosition: 'bottom right',
          backgroundRepeat: 'no-repeat',
          opacity: 0.12,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          maskImage: 'radial-gradient(circle at 60% 60%, black 10%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(circle at 60% 60%, black 10%, transparent 70%)',
        }}
      />

      {/* ── Content ──────────────────────────── */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gap: 'clamp(1.5rem, 3vw, 2.5rem)',
          paddingTop: 'clamp(6.5rem, 12vh, 8.5rem)',
          paddingBottom: 'clamp(1.5rem, 4vh, 2.5rem)',
          alignItems: 'center',
        }}
      >
        {/* Left: text content */}
        <motion.div
          className="hero-text"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ maxWidth: '600px' }}
        >
          {/* Eyebrow */}
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.6875rem',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--green-muted)',
              marginBottom: '1.25rem',
            }}
          >
            Dankzy's Dopehouse · Solana
          </p>

          {/* Heading */}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.25rem, 7.5vw, 6rem)',
              lineHeight: 1.0,
              letterSpacing: '0.01em',
              color: 'var(--text-primary)',
              marginBottom: '1.5rem',
            }}
          >
            Cannabis culture.
            <br />
            <span style={{ color: 'var(--green-accent)' }}>A new digital house.</span>
          </h1>

          {/* Body */}
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9375rem, 2vw, 1.0625rem)',
              lineHeight: 1.7,
              color: 'var(--text-secondary)',
              maxWidth: '480px',
              marginBottom: '2.25rem',
            }}
          >
            Dankzy's Dopehouse is an early-stage community exploring how cannabis culture,
            merchandise, real-world ambitions, and digital experiences can connect through Solana.
          </p>

          {/* Action buttons */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.875rem',
              alignItems: 'center',
              marginBottom: '2rem',
            }}
          >
            <a
              href={LINKS.chart}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              aria-label="View $DOPE chart on DexScreener (opens in new tab)"
            >
              View $DOPE Chart
              <ExternalLink size={14} strokeWidth={2.5} aria-hidden="true" />
            </a>
            <a
              href={LINKS.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              aria-label="Join Dankzy's Dopehouse on Telegram (opens in new tab)"
            >
              Join the Dopehouse
            </a>
          </div>

          {/* Contract address */}
          <ContractAddress />
        </motion.div>

        {/* Right: coin image */}
        <motion.div
          className="hero-coin"
          aria-hidden="true"
          animate={coinAnimation}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <img
            src="/coin.png"
            alt=""
            style={{
              width: 'clamp(200px, 38vw, 420px)',
              height: 'auto',
              objectFit: 'contain',
              filter: 'drop-shadow(0 8px 40px rgba(120, 201, 67, 0.18))',
              userSelect: 'none',
              pointerEvents: 'none',
            }}
            loading="eager"
            draggable={false}
          />
        </motion.div>
      </div>

      {/* ── Responsive layout ────────────────── */}
      <style>{`
        #hero .container {
          grid-template-columns: 1fr;
        }

        @media (min-width: 900px) {
          #hero .container {
            grid-template-columns: 1fr auto;
            gap: clamp(3rem, 5vw, 5rem);
          }
          .hero-text {
            max-width: 580px;
          }
          .hero-coin {
            order: 2;
          }
        }

        @media (max-width: 899px) {
          .hero-coin {
            order: 2;
          }
        }

        @media (max-width: 480px) {
          #hero {
            min-height: auto;
          }
          #hero .container {
            padding-top: 6rem;
            padding-bottom: 2rem;
            gap: 1.5rem;
          }
        }

        @media (max-width: 360px) {
          #hero .container {
            padding-top: 5.5rem;
          }
        }
      `}</style>
    </section>
  )
}
