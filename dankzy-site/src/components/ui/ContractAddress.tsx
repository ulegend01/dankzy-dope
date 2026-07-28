import { Copy, Check, AlertCircle } from 'lucide-react'
import { useCopyAddress } from '../../hooks/useCopyAddress'
import { SITE } from '../../constants/site'

interface ContractAddressProps {
  address?: string
}

export function ContractAddress({ address = SITE.contractAddress }: ContractAddressProps) {
  const { copy, copied, error } = useCopyAddress(address)

  // Short-form for display: first 6 … last 6
  const short = `${address.slice(0, 6)}…${address.slice(-6)}`

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        gap: '0.375rem',
        maxWidth: '100%',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.6875rem',
          fontWeight: 500,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--green-muted)',
        }}
      >
        Official contract · Solana
      </span>

      <button
        type="button"
        onClick={copy}
        aria-label={`Copy official contract address: ${address}`}
        title={copied ? 'Copied!' : error ? 'Copy failed — please copy manually' : 'Copy contract address'}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.5rem 0.875rem',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-green)',
          borderRadius: '6px',
          cursor: 'pointer',
          transition: 'border-color 0.2s ease, background-color 0.2s ease',
          maxWidth: '100%',
          overflow: 'hidden',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget
          el.style.borderColor = 'rgba(162, 233, 104, 0.32)'
          el.style.backgroundColor = 'var(--bg-raised)'
        }}
        onMouseLeave={e => {
          const el = e.currentTarget
          el.style.borderColor = 'var(--border-green)'
          el.style.backgroundColor = 'var(--bg-surface)'
        }}
      >
        {/* Full address for screen readers, hidden visually */}
        <span className="sr-only" aria-live="polite">
          {copied ? 'Copied to clipboard' : error ? 'Copy failed' : address}
        </span>

        {/* Displayed address — short on narrow, full on wider screens */}
        <span
          aria-hidden="true"
          style={{
            fontFamily: '"Courier New", "Courier", monospace',
            fontSize: 'clamp(0.6875rem, 2.2vw, 0.8125rem)',
            color: copied ? 'var(--green-accent)' : error ? '#f87171' : 'var(--text-primary)',
            letterSpacing: '0.02em',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            minWidth: 0,
            transition: 'color 0.2s ease',
          }}
        >
          {/* Show short on very narrow, full address otherwise */}
          <span className="addr-full">{address}</span>
          <span className="addr-short">{short}</span>
        </span>

        {/* Copy icon / feedback */}
        <span
          aria-hidden="true"
          style={{
            flexShrink: 0,
            color: copied
              ? 'var(--green-accent)'
              : error
              ? '#f87171'
              : 'var(--text-secondary)',
            display: 'flex',
            transition: 'color 0.2s ease',
          }}
        >
          {copied ? (
            <Check size={14} strokeWidth={2.5} />
          ) : error ? (
            <AlertCircle size={14} strokeWidth={2} />
          ) : (
            <Copy size={14} strokeWidth={2} />
          )}
        </span>
      </button>

      {/* Error message visible text */}
      {error && (
        <span
          role="alert"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            color: '#f87171',
          }}
        >
          Clipboard unavailable — copy manually above
        </span>
      )}

      <style>{`
        .addr-full  { display: none; }
        .addr-short { display: inline; }

        @media (min-width: 480px) {
          .addr-full  { display: inline; }
          .addr-short { display: none; }
        }

        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0,0,0,0);
          white-space: nowrap;
          border-width: 0;
        }
      `}</style>
    </div>
  )
}
