import { ExternalLink } from 'lucide-react'
import { LINKS } from '../constants/site'

export function FinalCTA() {

  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      style={{
        paddingBlock: 'calc(var(--section-py) * 1.2)',
        borderTop: '1px solid var(--border-neutral)',
        backgroundColor: 'var(--bg-base)',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      {/* ── Subtle background smoke ────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '-20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(800px, 90vw)',
          height: 'min(500px, 60vh)',
          backgroundImage: 'url(/green-smoke.png)',
          backgroundSize: 'contain',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
          opacity: 0.1,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          maskImage: 'radial-gradient(circle at 50% 50%, black 10%, transparent 65%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 10%, transparent 65%)',
          zIndex: 1,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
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
          STAY $DOPE
        </p>

        <h2
          id="cta-heading"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.75rem, 6.5vw, 5rem)',
            lineHeight: 1,
            letterSpacing: '0.01em',
            color: 'var(--text-primary)',
            maxWidth: '18ch',
            marginBottom: '1.5rem',
          }}
        >
          The house is only getting started.
        </h2>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.9375rem, 2vw, 1.0625rem)',
            lineHeight: 1.75,
            color: 'var(--text-secondary)',
            maxWidth: '520px',
            marginBottom: '2.5rem',
          }}
        >
          Follow the project, verify the official contract, and stay connected as Dankzy’s Dopehouse continues to develop.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <a
            href={LINKS.buy}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Buy $DOPE
            <ExternalLink size={14} strokeWidth={2.5} />
          </a>
          
          <a
            href={LINKS.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Join Community
          </a>

          <a
            href={LINKS.chart}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
            style={{
              fontSize: '0.875rem',
              fontWeight: 600,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            View Chart
            <ExternalLink size={14} style={{ marginLeft: '4px' }} />
          </a>
        </div>
      </div>
    </section>
  )
}
