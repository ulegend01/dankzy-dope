type AreaStatus = 'active' | 'planned'

interface EcosystemArea {
  title: string
  description: string
  status: AreaStatus
}

const ECOSYSTEM_ROWS: [EcosystemArea, EcosystemArea][] = [
  [
    {
      title: 'Community',
      description: 'People, conversation, participation and shared growth.',
      status: 'active',
    },
    {
      title: 'Cannabis culture',
      description: 'A brand rooted in cannabis identity and lifestyle.',
      status: 'active',
    },
  ],
  [
    {
      title: 'Merchandise',
      description: 'Planned branded apparel, accessories and physical releases.',
      status: 'planned',
    },
    {
      title: 'Commercial cultivation',
      description:
        'A future ambition dependent on legal, operational and licensing requirements.',
      status: 'planned',
    },
  ],
  [
    {
      title: 'Distribution',
      description:
        'Exploring lawful pathways for future product and merchandise distribution.',
      status: 'planned',
    },
    {
      title: 'Web2 experiences',
      description: 'Accessible digital tools, content and community services.',
      status: 'planned',
    },
  ],
  [
    {
      title: 'Web3 tools',
      description:
        'Solana-based experiences and community features still under development.',
      status: 'planned',
    },
    {
      title: 'IRL experiences',
      description:
        'Potential events, collaborations and real-world community activity.',
      status: 'planned',
    },
  ],
]

function StatusLabel({ status }: { status: AreaStatus }) {
  const isActive = status === 'active'

  return (
    <span
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.625rem',
        fontWeight: 600,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: isActive ? 'var(--green-muted)' : 'var(--text-secondary)',
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}
    >
      {isActive ? 'Active' : 'Planned'}
    </span>
  )
}

function EcosystemEntry({ area }: { area: EcosystemArea }) {
  return (
    <article className="eco-entry">
      <div className="eco-entry-header">
        <h3
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.9375rem, 2vw, 1rem)',
            fontWeight: 600,
            color: 'var(--text-primary)',
            letterSpacing: '0.01em',
            lineHeight: 1.3,
          }}
        >
          {area.title}
        </h3>
        <StatusLabel status={area.status} />
      </div>
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(0.8125rem, 1.8vw, 0.9375rem)',
          lineHeight: 1.65,
          color: 'var(--text-secondary)',
          marginTop: '0.5rem',
        }}
      >
        {area.description}
      </p>
    </article>
  )
}

export function Ecosystem() {
  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
      style={{
        paddingBlock: 'var(--section-py)',
        borderTop: '1px solid var(--border-neutral)',
        backgroundColor: '#080B08',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        {/* Section intro */}
        <header
          style={{
            maxWidth: '640px',
            marginBottom: 'clamp(3rem, 6vw, 4.5rem)',
          }}
        >
          <h2
            id="ecosystem-heading"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
              lineHeight: 1.05,
              letterSpacing: '0.01em',
              color: 'var(--text-primary)',
              marginBottom: '1.25rem',
            }}
          >
            The Dopehouse ecosystem
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9375rem, 2vw, 1.0625rem)',
              lineHeight: 1.75,
              color: 'var(--text-secondary)',
            }}
          >
            The long-term direction brings culture, community, physical ideas and digital
            experiences into one connected house.
          </p>
        </header>

        {/* Editorial rows */}
        <ol className="eco-rows" style={{ listStyle: 'none' }}>
          {ECOSYSTEM_ROWS.map((pair, rowIndex) => (
            <li key={rowIndex} className="eco-row">
              <span
                className="eco-row-num"
                aria-hidden="true"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
                  color: 'var(--green-muted)',
                  letterSpacing: '0.04em',
                  lineHeight: 1,
                }}
              >
                {String(rowIndex + 1).padStart(2, '0')}
              </span>
              <div className="eco-row-entries">
                {pair.map(area => (
                  <EcosystemEntry key={area.title} area={area} />
                ))}
              </div>
            </li>
          ))}
        </ol>

        {/* Concept visuals */}
        <div className="eco-composition">
          <div className="eco-composition-images">
            <div className="eco-img-merch-wrap">
              <img
                src="/merch.png"
                alt="Future merchandise concept"
                loading="lazy"
                draggable={false}
                className="eco-img-merch"
              />
            </div>
            <div className="eco-img-jar-wrap">
              <img
                src="/glass-jar.png"
                alt="Future product jar presentation concept"
                loading="lazy"
                draggable={false}
                className="eco-img-jar"
              />
            </div>
          </div>
          <p className="eco-composition-note">
            Early visual concepts for future merchandise and product presentation.
          </p>
        </div>
      </div>

      <style>{`
        .eco-rows {
          display: flex;
          flex-direction: column;
          gap: 0;
          margin-bottom: clamp(3rem, 6vw, 5rem);
        }

        .eco-row {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: clamp(1.25rem, 3vw, 2.5rem);
          padding-block: clamp(1.75rem, 3.5vw, 2.5rem);
          border-bottom: 1px solid var(--border-neutral);
          align-items: start;
        }

        .eco-row:first-child {
          border-top: 1px solid var(--border-neutral);
        }

        .eco-row-entries {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(1.5rem, 3vw, 2.5rem);
          min-width: 0;
        }

        .eco-entry {
          min-width: 0;
        }

        .eco-entry-header {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 1rem;
        }

        .eco-composition {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .eco-composition-images {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        .eco-img-merch-wrap {
          overflow: hidden;
          border: 1px solid var(--border-neutral);
          background-color: var(--bg-raised);
        }

        .eco-img-merch {
          width: 100%;
          height: auto;
          aspect-ratio: 16 / 10;
          object-fit: cover;
          display: block;
        }

        .eco-img-jar-wrap {
          overflow: hidden;
          border: 1px solid var(--border-neutral);
          background-color: var(--bg-raised);
          display: flex;
          justify-content: center;
          align-items: center;
          max-width: 240px;
          margin-inline: auto;
        }

        .eco-img-jar {
          width: 100%;
          height: auto;
          aspect-ratio: 1 / 1.1;
          padding: 1.25rem;
          object-fit: contain;
          display: block;
        }

        .eco-composition-note {
          font-family: var(--font-body);
          font-size: 0.75rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        @media (min-width: 640px) {
          .eco-row-entries {
            grid-template-columns: 1fr 1fr;
          }

          .eco-composition-images {
            grid-template-columns: 1.8fr 1fr;
            gap: clamp(1.5rem, 3vw, 2.5rem);
            align-items: center;
          }

          .eco-img-jar-wrap {
            max-width: 100%;
            margin-inline: 0;
          }
        }

        @media (min-width: 1024px) {
          .eco-row {
            gap: 3rem;
          }

          .eco-row-num {
            padding-top: 0.125rem;
          }
        }

        @media (max-width: 480px) {
          .eco-entry-header {
            flex-wrap: wrap;
            gap: 0.375rem 0.75rem;
          }
        }

        @media (max-width: 360px) {
          .eco-row {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }

          .eco-row-num {
            margin-bottom: 0.25rem;
          }
        }
      `}</style>
    </section>
  )
}
