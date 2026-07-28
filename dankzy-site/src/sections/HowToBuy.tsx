import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, Copy, Check, AlertCircle } from 'lucide-react'
import { SITE, LINKS } from '../constants/site'
import { useCopyAddress } from '../hooks/useCopyAddress'

export function HowToBuy() {
  const prefersReducedMotion = useReducedMotion()
  const { copy, copied, error } = useCopyAddress(SITE.contractAddress)

  const steps = [
    { num: '01', title: 'Get a Solana wallet', desc: 'Use Phantom or Solflare.' },
    { num: '02', title: 'Add SOL', desc: 'Transfer SOL into your wallet from a supported exchange or another wallet.' },
    { num: '03', title: 'Verify the contract', desc: 'Use only the official $DOPE contract shown on this website.', isContract: true },
    { num: '04', title: 'Swap on Jupiter', desc: 'Open Jupiter, review the token details, enter your amount, and complete the transaction.' },
  ]

  return (
    <section
      id="how-to-buy"
      aria-labelledby="how-to-buy-heading"
      style={{
        paddingBlock: 'var(--section-py)',
        borderTop: '1px solid var(--border-neutral)',
        backgroundColor: 'var(--bg-base)',
        overflow: 'hidden',
      }}
    >
      <div className="container buy-grid">
        {/* Left column: Intro & Actions */}
        <div className="buy-intro">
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
            PURCHASE GUIDE
          </p>
          <h2
            id="how-to-buy-heading"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
              lineHeight: 1.05,
              letterSpacing: '0.01em',
              color: 'var(--text-primary)',
              marginBottom: '1.25rem',
            }}
          >
            How to buy $DOPE
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9375rem, 2vw, 1.0625rem)',
              lineHeight: 1.75,
              color: 'var(--text-secondary)',
              marginBottom: '2rem',
            }}
          >
            Use the verified contract address, review the token on Jupiter, and complete the swap from your own Solana wallet.
          </p>

          <div className="buy-actions">
            <a
              href={LINKS.buy}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Buy $DOPE
              <ExternalLink size={14} strokeWidth={2.5} />
            </a>
            <button
              type="button"
              onClick={copy}
              className="btn btn-outline"
              title={copied ? 'Copied!' : error ? 'Copy failed' : 'Copy contract address'}
            >
              {copied ? (
                <>
                  Copied
                  <Check size={14} strokeWidth={2.5} style={{ color: 'var(--green-accent)' }} />
                </>
              ) : error ? (
                <>
                  Failed
                  <AlertCircle size={14} style={{ color: '#f87171' }} />
                </>
              ) : (
                <>
                  Copy Contract
                  <Copy size={14} />
                </>
              )}
            </button>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              color: 'var(--green-muted)',
              marginTop: '1.5rem',
            }}
          >
            Always verify the contract address before completing a swap.
          </p>
        </div>

        {/* Right column: Steps list */}
        <motion.div
          className="buy-steps"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 16 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {steps.map((step) => (
            <div key={step.num} className="buy-step-row">
              <span
                className="buy-step-num"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
                  color: 'var(--green-muted)',
                  lineHeight: 1,
                }}
              >
                {step.num}
              </span>
              <div className="buy-step-content">
                <h3
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1.0625rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: '0.375rem',
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.9375rem',
                    lineHeight: 1.6,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {step.desc}
                </p>
                {step.isContract && (
                  <div
                    style={{
                      marginTop: '0.75rem',
                      fontFamily: 'Courier New, Courier, monospace',
                      fontSize: '0.8125rem',
                      color: 'var(--green-accent)',
                      wordBreak: 'break-all',
                      letterSpacing: '0.02em',
                    }}
                  >
                    <span className="addr-full">{SITE.contractAddress}</span>
                    <span className="addr-short">
                      {`${SITE.contractAddress.slice(0, 6)}…${SITE.contractAddress.slice(-6)}`}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .buy-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(3rem, 6vw, 5rem);
          align-items: start;
        }

        .buy-intro {
          max-width: 540px;
        }

        .buy-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.875rem;
          align-items: center;
        }

        .buy-steps {
          display: flex;
          flex-direction: column;
        }

        .buy-step-row {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: clamp(1.25rem, 3vw, 2rem);
          padding-block: clamp(1.25rem, 2.5vw, 1.75rem);
          border-bottom: 1px solid var(--border-neutral);
        }

        .buy-step-row:first-child {
          border-top: 1px solid var(--border-neutral);
          padding-top: 0;
        }

        .buy-step-num {
          padding-top: 0.125rem;
        }

        .addr-full {
          display: none;
        }
        .addr-short {
          display: inline;
        }

        @media (min-width: 480px) {
          .addr-full {
            display: inline;
          }
          .addr-short {
            display: none;
          }
        }

        @media (min-width: 768px) {
          .buy-steps {
            display: grid;
            grid-template-columns: 1fr 1fr;
            column-gap: 2rem;
            row-gap: 1rem;
          }

          .buy-step-row {
            border-bottom: none;
            padding-block: 1rem;
          }

          .buy-step-row:nth-child(1),
          .buy-step-row:nth-child(2) {
            border-bottom: 1px solid var(--border-neutral);
            padding-top: 1rem;
            padding-bottom: 2rem;
          }

          .buy-step-row:nth-child(3),
          .buy-step-row:nth-child(4) {
            padding-top: 2rem;
          }
        }

        @media (min-width: 1024px) {
          .buy-grid {
            grid-template-columns: 1fr 1.2fr;
            gap: clamp(4rem, 6vw, 6.5rem);
            align-items: center;
          }

          .buy-step-row:nth-child(1),
          .buy-step-row:nth-child(2) {
            padding-top: 0;
          }
        }
      `}</style>
    </section>
  )
}
