import { Copy, Check, AlertCircle, ExternalLink } from 'lucide-react'
import { SITE, LINKS } from '../../constants/site'
import { useCopyAddress } from '../../hooks/useCopyAddress'

const footerNav = [
  { label: 'Vision', href: '#vision' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Token', href: '#token' },
  { label: 'Project Paper', href: '#project-paper' },
  { label: 'How to Buy', href: '#how-to-buy' },
  { label: 'Community', href: '#community' },
]

const socialLinks = [
  {
    name: 'X',
    url: LINKS.twitter,
    icon: (
      <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: 'Telegram',
    url: LINKS.telegram,
    icon: (
      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    url: LINKS.tiktok,
    icon: (
      <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.83.99 2.01 1.68 3.29 1.95v3.91c-1.18-.08-2.35-.49-3.37-1.12-.76-.48-1.4-1.13-1.89-1.9v7.91c0 5.42-4.93 9.47-10.42 8.42-3.8-.73-6.6-4.22-6.6-8.08 0-5.83 5.4-10.4 11.22-8.91v3.96c-2.92-.85-6.07 1.02-6.52 4.02-.45 3.03 1.68 5.86 4.7 6.13 2.92.26 5.56-1.89 5.56-4.83.02-4.56.01-9.11.02-13.67z"/>
      </svg>
    ),
  },
  {
    name: 'Linktree',
    url: LINKS.linktree,
    icon: (
      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
]

export function Footer() {
  const { copy, copied, error } = useCopyAddress(SITE.contractAddress)

  return (
    <footer
      role="contentinfo"
      style={{
        borderTop: '1px solid var(--border-neutral)',
        backgroundColor: '#040604',
        overflow: 'hidden',
      }}
    >
      {/* ── Main footer grid ─────────────────── */}
      <div className="container footer-grid" style={{ paddingBlock: 'clamp(3rem, 6vw, 5rem)' }}>
        {/* Brand column */}
        <div className="footer-brand">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <img
              src="/logo.png"
              alt=""
              width={32}
              height={32}
              style={{ display: 'block' }}
            />
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                color: 'var(--text-primary)',
                letterSpacing: '0.02em',
              }}
            >
              {SITE.name}
            </span>
          </div>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.8125rem',
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
              maxWidth: '320px',
              marginBottom: '1.5rem',
            }}
          >
            An early-stage Solana community exploring cannabis culture, merchandise, real-world ambition, and digital experiences.
          </p>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.name} – opens in new tab`}
                className="footer-social-icon"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation column */}
        <nav className="footer-nav-col" aria-label="Footer navigation">
          <h3 className="footer-col-heading">Navigate</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {footerNav.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="footer-nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions column */}
        <div className="footer-actions-col">
          <h3 className="footer-col-heading">Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
            <a
              href={LINKS.buy}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-action-link"
            >
              Buy on Jupiter
              <ExternalLink size={12} />
            </a>
            <a
              href={LINKS.chart}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-action-link"
            >
              View Chart
              <ExternalLink size={12} />
            </a>
          </div>

          {/* Contract */}
          <div style={{ marginTop: '1.5rem' }}>
            <h3 className="footer-col-heading">Official Contract</h3>
            <div
              style={{
                fontFamily: '"Courier New", Courier, monospace',
                fontSize: '0.6875rem',
                color: 'var(--text-secondary)',
                wordBreak: 'break-all',
                lineHeight: 1.5,
                marginBottom: '0.5rem',
              }}
            >
              {SITE.contractAddress}
            </div>
            <button
              type="button"
              onClick={copy}
              className="footer-copy-btn"
              title={copied ? 'Copied!' : error ? 'Copy failed' : 'Copy contract address'}
            >
              {copied ? (
                <>
                  Copied
                  <Check size={12} strokeWidth={2.5} style={{ color: 'var(--green-accent)' }} />
                </>
              ) : error ? (
                <>
                  Failed
                  <AlertCircle size={12} style={{ color: '#f87171' }} />
                </>
              ) : (
                <>
                  Copy
                  <Copy size={12} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── Disclaimer ───────────────────────── */}
      <div
        style={{
          borderTop: '1px solid var(--border-neutral)',
          paddingBlock: 'clamp(1.5rem, 3vw, 2.5rem)',
        }}
      >
        <div className="container">
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              lineHeight: 1.7,
              color: 'var(--text-secondary)',
              maxWidth: '800px',
            }}
          >
            $DOPE is a highly speculative crypto asset connected to an early-stage community project. No financial return, product launch, cultivation operation, merchandise release, partnership, roadmap outcome, or future utility is guaranteed. Crypto assets are volatile and you may lose all funds used to purchase them. Nothing on this website is financial, legal, or investment advice. Always conduct your own research and verify the official contract address before interacting with the token.
          </p>
        </div>
      </div>

      {/* ── Copyright ────────────────────────── */}
      <div
        style={{
          borderTop: '1px solid var(--border-neutral)',
          paddingBlock: '1.25rem',
        }}
      >
        <div className="container">
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.6875rem',
              color: 'var(--green-muted)',
              letterSpacing: '0.02em',
            }}
          >
            © 2026 Dankzy's Dopehouse. All rights reserved.
          </p>
        </div>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
        }

        .footer-col-heading {
          font-family: var(--font-body);
          font-size: 0.6875rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--green-muted);
          margin-bottom: 1rem;
        }

        .footer-nav-link {
          display: block;
          font-family: var(--font-body);
          font-size: 0.875rem;
          color: var(--text-secondary);
          padding-block: 0.3125rem;
          transition: color 0.2s ease;
        }

        .footer-nav-link:hover,
        .footer-nav-link:focus-visible {
          color: var(--text-primary);
        }

        .footer-action-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-body);
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          padding-block: 0.25rem;
          transition: color 0.2s ease;
        }

        .footer-action-link:hover,
        .footer-action-link:focus-visible {
          color: var(--green-accent);
        }

        .footer-social-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border: 1px solid var(--border-neutral);
          border-radius: 6px;
          color: var(--text-secondary);
          transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
        }

        .footer-social-icon:hover,
        .footer-social-icon:focus-visible {
          color: var(--green-accent);
          border-color: rgba(255, 255, 255, 0.15);
          background-color: rgba(255, 255, 255, 0.03);
        }

        .footer-copy-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.375rem;
          padding: 0.375rem 0.75rem;
          border: 1px solid var(--border-neutral);
          border-radius: 4px;
          background: transparent;
          color: var(--text-secondary);
          font-family: var(--font-body);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          cursor: pointer;
          transition: color 0.2s ease, border-color 0.2s ease;
        }

        .footer-copy-btn:hover,
        .footer-copy-btn:focus-visible {
          color: var(--text-primary);
          border-color: rgba(255, 255, 255, 0.15);
        }

        @media (min-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2.5rem 3rem;
          }

          .footer-brand {
            grid-column: 1 / -1;
          }
        }

        @media (min-width: 900px) {
          .footer-grid {
            grid-template-columns: 1.5fr 1fr 1fr;
            gap: clamp(2.5rem, 4vw, 4rem);
          }

          .footer-brand {
            grid-column: auto;
          }
        }
      `}</style>
    </footer>
  )
}
