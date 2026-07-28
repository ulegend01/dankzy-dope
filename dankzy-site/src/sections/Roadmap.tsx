import { motion, useReducedMotion } from 'framer-motion'

interface RoadmapItem {
  number: string
  title: string
  status: 'Completed' | 'In progress' | 'Planned'
  items: string[]
}

const ROADMAP_PHASES: RoadmapItem[] = [
  {
    number: '01',
    title: 'Foundation',
    status: 'Completed',
    items: [
      '$DOPE token launched',
      'Community channels established',
      'Initial holder growth',
      'Official website introduced',
    ],
  },
  {
    number: '02',
    title: 'Brand and community',
    status: 'In progress',
    items: [
      'Strengthen the Dankzy’s Dopehouse identity',
      'Improve project communication',
      'Expand community activity',
      'Introduce original content and campaigns',
    ],
  },
  {
    number: '03',
    title: 'Merchandise and digital experiences',
    status: 'Planned',
    items: [
      'Explore branded merchandise',
      'Develop community reward concepts',
      'Introduce useful Web2 and Web3 experiences',
      'Evaluate digital marketplace opportunities',
    ],
  },
  {
    number: '04',
    title: 'Real-world expansion',
    status: 'Planned',
    items: [
      'Research suitable jurisdictions and licensing requirements',
      'Explore legal cultivation and distribution opportunities',
      'Develop possible product and partnership pathways',
      'Connect digital community experiences with real-world utility',
    ],
  },
]

export function Roadmap() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      style={{
        paddingBlock: 'var(--section-py)',
        borderTop: '1px solid var(--border-neutral)',
        backgroundColor: 'var(--bg-raised)',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        {/* Section header */}
        <header
          style={{
            maxWidth: '640px',
            marginBottom: 'clamp(3rem, 6vw, 4.5rem)',
          }}
        >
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
            THE ROADMAP
          </p>
          <h2
            id="roadmap-heading"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
              lineHeight: 1.05,
              letterSpacing: '0.01em',
              color: 'var(--text-primary)',
              marginBottom: '1.25rem',
            }}
          >
            Growing the house, one phase at a time.
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9375rem, 2vw, 1.0625rem)',
              lineHeight: 1.75,
              color: 'var(--text-secondary)',
            }}
          >
            The direction is ambitious, but the project is still early. Each phase focuses on building the brand, community, and foundation before expanding into products, tools, and real-world opportunities.
          </p>
        </header>

        {/* Phase timeline grid */}
        <motion.div
          className="roadmap-grid"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 16 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {ROADMAP_PHASES.map((phase) => {
            const isCompleted = phase.status === 'Completed'
            const isInProgress = phase.status === 'In progress'

            let statusColor = 'var(--text-secondary)'
            if (isCompleted) statusColor = 'var(--green-primary)'
            else if (isInProgress) statusColor = 'var(--green-accent)'

            return (
              <div key={phase.number} className="roadmap-col">
                <div className="roadmap-phase-header">
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(2.25rem, 3.5vw, 2.75rem)',
                      color: isCompleted ? 'var(--green-primary)' : isInProgress ? 'var(--green-accent)' : 'var(--green-muted)',
                      lineHeight: 1,
                      letterSpacing: '0.02em',
                    }}
                  >
                    {phase.number}
                  </span>
                  
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.625rem',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: statusColor,
                      border: `1px solid ${isCompleted ? 'rgba(120, 201, 67, 0.25)' : isInProgress ? 'rgba(162, 233, 104, 0.25)' : 'var(--border-neutral)'}`,
                      padding: '0.1875rem 0.5rem',
                      borderRadius: '4px',
                      backgroundColor: isCompleted ? 'rgba(120, 201, 67, 0.05)' : isInProgress ? 'rgba(162, 233, 104, 0.05)' : 'rgba(255,255,255,0.02)',
                    }}
                  >
                    {phase.status}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1.0625rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginTop: '0.75rem',
                    marginBottom: '1rem',
                    lineHeight: 1.3,
                  }}
                >
                  {phase.title}
                </h3>

                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    padding: 0,
                    margin: 0,
                  }}
                >
                  {phase.items.map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.875rem',
                        lineHeight: 1.5,
                        color: isCompleted ? 'var(--text-primary)' : 'var(--text-secondary)',
                        position: 'relative',
                        paddingLeft: '1.125rem',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: '0.55em',
                          width: '4px',
                          height: '4px',
                          borderRadius: '50%',
                          backgroundColor: isCompleted ? 'var(--green-primary)' : isInProgress ? 'var(--green-accent)' : 'var(--green-muted)',
                        }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </motion.div>
      </div>

      <style>{`
        .roadmap-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0;
        }

        .roadmap-col {
          position: relative;
          display: flex;
          flex-direction: column;
          padding-block: clamp(1.75rem, 3.5vw, 2.5rem);
          border-bottom: 1px solid var(--border-neutral);
        }

        .roadmap-col:first-child {
          border-top: 1px solid var(--border-neutral);
        }

        .roadmap-phase-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        @media (min-width: 640px) {
          .roadmap-grid {
            grid-template-columns: 1fr 1fr;
            column-gap: clamp(1.5rem, 3vw, 2.5rem);
          }

          .roadmap-col:nth-child(1),
          .roadmap-col:nth-child(2) {
            border-top: 1px solid var(--border-neutral);
          }

          .roadmap-col:nth-child(odd) {
            border-right: none;
          }

          .roadmap-col:nth-last-child(-n+2) {
            border-bottom: 1px solid var(--border-neutral);
          }
        }

        @media (min-width: 1024px) {
          .roadmap-grid {
            grid-template-columns: repeat(4, 1fr);
            column-gap: clamp(1.5rem, 3vw, 2.5rem);
            border-top: 1px solid var(--border-neutral);
            border-bottom: 1px solid var(--border-neutral);
          }

          .roadmap-col {
            border-top: none !important;
            border-bottom: none !important;
            padding-block: clamp(2rem, 3.5vw, 2.75rem);
          }

          .roadmap-col:not(:last-child)::after {
            content: '';
            position: absolute;
            top: 2rem;
            bottom: 2rem;
            right: calc(clamp(1.5rem, 3vw, 2.5rem) / -2);
            width: 1px;
            background-color: var(--border-neutral);
          }
        }
      `}</style>
    </section>
  )
}
