import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, Copy, Check, AlertCircle } from 'lucide-react'
import { SITE, LINKS } from '../constants/site'
import { useCopyAddress } from '../hooks/useCopyAddress'

export function TokenInfo() {
  const prefersReducedMotion = useReducedMotion()
  const { copy, copied, error } = useCopyAddress(SITE.contractAddress)

  const infoItems = [
    { label: 'Name', value: SITE.name },
    { label: 'Ticker', value: SITE.ticker },
    { label: 'Network', value: SITE.blockchain },
    { label: 'Official Contract', value: SITE.contractAddress, isContract: true },
    { label: 'Project Status', value: 'Early-stage community project' },
    { label: 'Current Direction', value: 'Cannabis culture, merchandise, IRL, Web2, and Web3 exploration' },
  ]

  return (
    <section
      id="token"
      aria-labelledby="token-heading"
      style={{
        paddingBlock: 'var(--section-py)',
        borderTop: '1px solid var(--border-neutral)',
        backgroundColor: 'var(--bg-base)',
        overflow: 'hidden',
      }}
    >
      <div className="container token-grid">
        {/* Left side: Intro & Actions */}
        <div className="token-intro">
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
            TOKEN INFORMATION
          </p>
          <h2
            id="token-heading"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
              lineHeight: 1.05,
              letterSpacing: '0.01em',
              color: 'var(--text-primary)',
              marginBottom: '1.25rem',
            }}
          >
            The verified details.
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
            $DOPE is the Solana token connected to the Dankzy’s Dopehouse community. Always verify the official contract address before viewing the market or completing a swap.
          </p>

          <div className="token-actions">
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
              href={LINKS.chart}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              View Chart
              <ExternalLink size={14} />
            </a>
            <button
              type="button"
              onClick={copy}
              className="btn btn-ghost"
              style={{
                fontSize: '0.875rem',
                fontWeight: 600,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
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
        </div>

        {/* Right side: Description list */}
        <motion.div
          className="token-details-wrap"
          initial={prefersReducedMotion ? {} : { opacity: 0, x: 20 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ width: '100%' }}
        >
          <dl className="token-dl">
            {infoItems.map((item, idx) => (
              <div key={idx} className="token-row">
                <dt className="token-dt">{item.label}</dt>
                <dd className="token-dd">
                  {item.isContract ? (
                    <span className="token-contract-display" title={item.value}>
                      <span className="addr-full">{item.value}</span>
                      <span className="addr-short">
                        {`${item.value.slice(0, 6)}…${item.value.slice(-6)}`}
                      </span>
                    </span>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>

      <style>{`
        .token-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(3rem, 6vw, 5rem);
          align-items: start;
        }

        .token-intro {
          max-width: 580px;
        }

        .token-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.875rem;
          align-items: center;
        }

        .token-dl {
          display: flex;
          flex-direction: column;
          border-top: 1px solid var(--border-neutral);
        }

        .token-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.375rem;
          padding-block: 1.5rem;
          border-bottom: 1px solid var(--border-neutral);
        }

        .token-dt {
          font-family: var(--font-body);
          font-size: 0.6875rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--green-muted);
        }

        .token-dd {
          font-family: var(--font-body);
          font-size: clamp(0.9375rem, 2vw, 1.0625rem);
          font-weight: 500;
          color: var(--text-primary);
          line-height: 1.6;
          word-break: break-word;
        }

        .token-contract-display {
          font-family: "Courier New", Courier, monospace;
          letter-spacing: 0.02em;
        }

        .token-contract-display .addr-full {
          display: none;
        }
        .token-contract-display .addr-short {
          display: inline;
        }

        @media (min-width: 480px) {
          .token-contract-display .addr-full {
            display: inline;
          }
          .token-contract-display .addr-short {
            display: none;
          }
        }

        @media (min-width: 768px) {
          .token-row {
            grid-template-columns: 160px 1fr;
            gap: 1.5rem;
            align-items: baseline;
          }
        }

        @media (min-width: 1024px) {
          .token-grid {
            grid-template-columns: 1fr 1.2fr;
            gap: clamp(4rem, 6vw, 6.5rem);
            align-items: center;
          }

          .token-dl {
            border-top: none;
          }

          .token-row:first-child {
            border-top: 1px solid var(--border-neutral);
          }
        }
      `}</style>
    </section>
  )
}
