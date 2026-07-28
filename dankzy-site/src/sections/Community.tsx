import { motion, useReducedMotion } from 'framer-motion'

export function Community() {
  const prefersReducedMotion = useReducedMotion()

  const socialLinks = [
    {
      name: 'X (formerly Twitter)',
      url: 'https://x.com/DankzysDope',
      label: 'Twitter / X',
      icon: (
        <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      )
    },
    {
      name: 'Telegram',
      url: 'https://t.me/+FhYAWC1_R8I1NWMx',
      label: 'Telegram Channel',
      icon: (
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>
      )
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@dankzys.dopehouse',
      label: 'TikTok Profile',
      icon: (
        <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.83.99 2.01 1.68 3.29 1.95v3.91c-1.18-.08-2.35-.49-3.37-1.12-.76-.48-1.4-1.13-1.89-1.9v7.91c0 5.42-4.93 9.47-10.42 8.42-3.8-.73-6.6-4.22-6.6-8.08 0-5.83 5.4-10.4 11.22-8.91v3.96c-2.92-.85-6.07 1.02-6.52 4.02-.45 3.03 1.68 5.86 4.7 6.13 2.92.26 5.56-1.89 5.56-4.83.02-4.56.01-9.11.02-13.67z"/>
        </svg>
      )
    },
    {
      name: 'Linktree',
      url: 'https://linktr.ee/dankzysdopehouse',
      label: 'Linktree Directory',
      icon: (
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
        </svg>
      )
    }
  ]

  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      style={{
        paddingBlock: 'var(--section-py)',
        borderTop: '1px solid var(--border-neutral)',
        backgroundColor: 'var(--bg-raised)',
        overflow: 'hidden',
      }}
    >
      <div className="container community-grid">
        {/* Left side: Cinematic Image */}
        <motion.figure
          className="community-figure"
          initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.98 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="community-image-wrap">
            <img
              src="/community.png"
              alt="Dankzy's Dopehouse community vibe representation"
              loading="lazy"
              draggable={false}
              className="community-image"
            />
          </div>
        </motion.figure>

        {/* Right side: Content & Social links */}
        <div className="community-content">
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
            OUR CHANNELS
          </p>
          <h2
            id="community-heading"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
              lineHeight: 1.05,
              letterSpacing: '0.01em',
              color: 'var(--text-primary)',
              marginBottom: '1.5rem',
            }}
          >
            Enter the Dopehouse
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9375rem, 2vw, 1.0625rem)',
              lineHeight: 1.75,
              color: 'var(--text-secondary)',
              marginBottom: '2.5rem',
              maxWidth: '480px',
            }}
          >
            Follow the project, join the conversation, and stay connected as the ecosystem develops.
          </p>

          <nav className="community-nav" aria-label="Social media links">
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {socialLinks.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="community-link"
                    aria-label={`Open ${link.name} in a new tab`}
                  >
                    <span className="community-link-icon">{link.icon}</span>
                    <span className="community-link-text">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <style>{`
        .community-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(3rem, 6vw, 5rem);
          align-items: center;
        }

        .community-figure {
          margin: 0;
          min-width: 0;
        }

        .community-image-wrap {
          overflow: hidden;
          border: 1px solid var(--border-neutral);
          background-color: var(--bg-surface);
        }

        .community-image {
          width: 100%;
          height: auto;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          display: block;
        }

        .community-content {
          max-width: 500px;
        }

        .community-link {
          display: inline-flex;
          align-items: center;
          gap: 0.875rem;
          padding: 0.75rem 1rem;
          border: 1px solid var(--border-neutral);
          border-radius: 6px;
          width: 100%;
          transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
          color: var(--text-secondary);
          font-family: var(--font-body);
          font-size: 0.875rem;
          font-weight: 500;
        }

        .community-link:hover,
        .community-link:focus-visible {
          background-color: rgba(255, 255, 255, 0.03);
          border-color: rgba(255, 255, 255, 0.15);
          color: var(--text-primary);
        }

        .community-link-icon {
          display: flex;
          color: var(--green-primary);
          transition: color 0.2s ease;
        }

        .community-link:hover .community-link-icon,
        .community-link:focus-visible .community-link-icon {
          color: var(--green-accent);
        }

        @media (min-width: 768px) {
          .community-link {
            width: auto;
            min-width: 240px;
          }
        }

        @media (min-width: 900px) {
          .community-grid {
            grid-template-columns: 1fr 1.1fr;
            gap: clamp(4rem, 6vw, 6.5rem);
          }

          .community-image {
            aspect-ratio: 5 / 4;
          }
        }
      `}</style>
    </section>
  )
}
