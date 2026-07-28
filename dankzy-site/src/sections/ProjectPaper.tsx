import { motion, useReducedMotion } from 'framer-motion'

export function ProjectPaper() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="project-paper"
      aria-labelledby="paper-heading"
      style={{
        paddingBlock: 'var(--section-py)',
        borderTop: '1px solid var(--border-neutral)',
        backgroundColor: 'var(--bg-raised)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ── Atmospheric green smoke ───────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: 'min(700px, 80vw)',
          height: 'min(700px, 80vh)',
          backgroundImage: 'url(/green-smoke.png)',
          backgroundSize: 'contain',
          backgroundPosition: 'top left',
          backgroundRepeat: 'no-repeat',
          opacity: 0.08,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          maskImage: 'radial-gradient(circle at 40% 40%, black 15%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(circle at 40% 40%, black 15%, transparent 75%)',
          zIndex: 1,
        }}
      />

      <div className="container paper-grid" style={{ position: 'relative', zIndex: 2 }}>
        {/* Left side: content */}
        <div className="paper-content">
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
            PROJECT PAPER
          </p>
          <h2
            id="paper-heading"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
              lineHeight: 1.05,
              letterSpacing: '0.01em',
              color: 'var(--text-primary)',
              marginBottom: '1.5rem',
            }}
          >
            The full direction,
            <br />
            documented clearly.
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9375rem, 2vw, 1.0625rem)',
              lineHeight: 1.75,
              color: 'var(--text-secondary)',
              marginBottom: '1.25rem',
              maxWidth: '540px',
            }}
          >
            The first Dankzy’s Dopehouse project paper will document the project vision, ecosystem direction, roadmap, verified token information, risks, and planned expansion across IRL, Web2, and Web3.
          </p>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.8125rem',
              lineHeight: 1.65,
              color: 'var(--green-muted)',
              paddingLeft: '1rem',
              borderLeft: '2px solid var(--border-green)',
              marginBottom: '2.25rem',
              maxWidth: '480px',
            }}
          >
            The document is still being prepared. No downloadable paper is currently available.
          </p>

          <button
            type="button"
            disabled
            aria-disabled="true"
            className="btn btn-outline"
            style={{
              opacity: 0.4,
              cursor: 'not-allowed',
              borderColor: 'var(--border-neutral)',
              color: 'var(--text-secondary)',
            }}
          >
            Project Paper Coming Soon
          </button>
        </div>

        {/* Right side: Restrained editorial document-line motif */}
        <motion.div
          className="paper-motif-wrap"
          aria-hidden="true"
          initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.98 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="paper-motif">
            <div className="paper-motif-header">
              <div className="paper-motif-dot" />
              <div className="paper-motif-line-short" />
            </div>
            <div className="paper-motif-body">
              <div className="paper-motif-line" />
              <div className="paper-motif-line" />
              <div className="paper-motif-line" />
              <div className="paper-motif-line-medium" />
              <div className="paper-motif-spacer" />
              <div className="paper-motif-line" />
              <div className="paper-motif-line" />
              <div className="paper-motif-line-short" />
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .paper-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(3rem, 6vw, 5rem);
          align-items: center;
        }

        .paper-content {
          max-width: 580px;
        }

        .paper-motif-wrap {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
        }

        .paper-motif {
          width: 100%;
          max-width: 380px;
          aspect-ratio: 1 / 1.3;
          border: 1px solid var(--border-neutral);
          background-color: var(--bg-raised);
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
        }

        .paper-motif-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          border-bottom: 1px solid var(--border-neutral);
          padding-bottom: 1.5rem;
        }

        .paper-motif-dot {
          width: 12px;
          height: 12px;
          background-color: var(--green-primary);
          border-radius: 50%;
        }

        .paper-motif-line-short {
          height: 8px;
          width: 60px;
          background-color: var(--border-neutral);
          border-radius: 2px;
        }

        .paper-motif-body {
          display: flex;
          flex-direction: column;
          gap: 0.875rem;
        }

        .paper-motif-line {
          height: 6px;
          width: 100%;
          background-color: rgba(255, 255, 255, 0.05);
          border-radius: 2px;
        }

        .paper-motif-line-medium {
          height: 6px;
          width: 75%;
          background-color: rgba(255, 255, 255, 0.05);
          border-radius: 2px;
        }

        .paper-motif-spacer {
          height: 1.5rem;
        }

        @media (min-width: 900px) {
          .paper-grid {
            grid-template-columns: 1fr 1fr;
            gap: clamp(4rem, 6vw, 6.5rem);
          }
          
          .paper-motif-wrap {
            justify-content: flex-end;
          }
        }
      `}</style>
    </section>
  )
}
