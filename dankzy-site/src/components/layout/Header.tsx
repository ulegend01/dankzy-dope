import { useState, useEffect, useCallback } from 'react'
import { Menu, X, ExternalLink } from 'lucide-react'
import { SITE, LINKS, NAV_LINKS } from '../../constants/site'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Track scroll for header style change
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Close menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const toggleMenu = useCallback(() => setMenuOpen(prev => !prev), [])

  return (
    <header
      role="banner"
      className="header"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'background-color 0.3s ease, border-color 0.3s ease',
        backgroundColor: scrolled ? 'rgba(5, 7, 5, 0.92)' : 'transparent',
        borderBottom: scrolled
          ? '1px solid rgba(255,255,255,0.09)'
          : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(10px)' : 'none',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: '72px', gap: '1.5rem' }}>

        {/* ── Logo ─────────────────────────────── */}
        <a
          href="#hero"
          aria-label={`${SITE.name} — home`}
          style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', flexShrink: 0, textDecoration: 'none' }}
        >
          <img
            src="/logo.png"
            alt={`${SITE.name} logo`}
            width={36}
            height={36}
            style={{ width: 36, height: 36, objectFit: 'contain' }}
            loading="eager"
          />
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 700,
              fontSize: '0.9375rem',
              color: 'var(--text-primary)',
              letterSpacing: '0.01em',
              whiteSpace: 'nowrap',
            }}>
              {SITE.name}
            </span>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: '0.6875rem',
              color: 'var(--green-primary)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginTop: '1px',
            }}>
              {SITE.ticker}
            </span>
          </span>
        </a>

        {/* ── Desktop Nav ──────────────────────── */}
        <nav
          aria-label="Primary navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            gap: '0.25rem',
          }}
          className="desktop-nav"
        >
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: '0.8125rem',
                color: 'var(--text-secondary)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                padding: '0.4rem 0.75rem',
                borderRadius: '4px',
                transition: 'color 0.2s ease',
                textDecoration: 'none',
              }}
              onMouseEnter={e => ((e.target as HTMLAnchorElement).style.color = 'var(--text-primary)')}
              onMouseLeave={e => ((e.target as HTMLAnchorElement).style.color = 'var(--text-secondary)')}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* ── Desktop CTAs ─────────────────────── */}
        <div
          className="desktop-ctas"
          style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', flexShrink: 0 }}
        >
          <a
            href={LINKS.chart}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-header-chart"
            aria-label="View $DOPE chart on DexScreener (opens in new tab)"
          >
            View Chart
            <ExternalLink size={12} strokeWidth={2.5} aria-hidden="true" />
          </a>
          <a
            href={LINKS.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-header-community"
            aria-label="Join Dankzy's Dopehouse on Telegram (opens in new tab)"
          >
            Join Community
          </a>
        </div>

        {/* ── Hamburger (mobile only) ───────────── */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="hamburger-btn"
          style={{
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            width: 44,
            height: 44,
            borderRadius: '6px',
            color: 'var(--text-primary)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            flexShrink: 0,
            marginLeft: 'auto',
          }}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {/* ── Mobile Menu ──────────────────────────── */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(5, 7, 5, 0.98)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          display: 'flex',
          flexDirection: 'column',
          padding: '5rem 1.5rem 2rem',
          gap: '0.5rem',
          zIndex: 99,
          transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
          overflowY: 'auto',
        }}
        className="mobile-menu"
      >
        <nav aria-label="Mobile navigation">
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2rem, 8vw, 2.75rem)',
                    color: 'var(--text-primary)',
                    padding: '0.5rem 0',
                    borderBottom: '1px solid var(--border-neutral)',
                    letterSpacing: '0.04em',
                    textDecoration: 'none',
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <a
            href={LINKS.chart}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
            aria-label="View $DOPE chart on DexScreener (opens in new tab)"
          >
            View $DOPE Chart
            <ExternalLink size={14} aria-hidden="true" />
          </a>
          <a
            href={LINKS.telegram}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="btn btn-outline"
            style={{ width: '100%', justifyContent: 'center' }}
            aria-label="Join Dankzy's Dopehouse on Telegram (opens in new tab)"
          >
            Join the Dopehouse
          </a>
        </div>
      </div>

      {/* Responsive styles via style tag */}
      <style>{`
        @media (max-width: 767px) {
          .desktop-nav,
          .desktop-ctas {
            display: none !important;
          }
          .hamburger-btn {
            display: flex !important;
          }
        }
        @media (min-width: 768px) {
          .mobile-menu {
            display: none !important;
          }
        }
        @media (max-width: 360px) {
          .header .container {
            padding-inline: 1rem;
          }
        }
      `}</style>
    </header>
  )
}
