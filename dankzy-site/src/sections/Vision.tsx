export function Vision() {
  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      style={{
        paddingBlock: 'var(--section-py)',
        borderTop: '1px solid var(--border-neutral)',
        overflow: 'hidden',
      }}
    >
      <div className="container vision-grid">
        {/* Text column */}
        <div className="vision-text">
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
            The Vision
          </p>

          <h2
            id="vision-heading"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
              lineHeight: 1.05,
              letterSpacing: '0.01em',
              color: 'var(--text-primary)',
              marginBottom: '1.75rem',
            }}
          >
            Building beyond the token.
          </h2>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              maxWidth: '540px',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.9375rem, 2vw, 1.0625rem)',
                lineHeight: 1.75,
                color: 'var(--text-secondary)',
              }}
            >
              Dankzy&apos;s Dopehouse aims to connect cannabis culture, merchandise,
              commercial ambition and digital community experiences within one evolving
              ecosystem.
            </p>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.9375rem, 2vw, 1.0625rem)',
                lineHeight: 1.75,
                color: 'var(--text-secondary)',
              }}
            >
              The project is still early. Its direction includes exploring opportunities
              across IRL, Web2 and Web3 while building the identity, community and
              foundation required to support those ideas responsibly.
            </p>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                lineHeight: 1.65,
                color: 'var(--green-muted)',
                paddingLeft: '1rem',
                borderLeft: '2px solid var(--border-green)',
                marginTop: '0.5rem',
              }}
            >
              Early-stage direction. Future products, services, cultivation activity and
              partnerships are not guaranteed.
            </p>
          </div>
        </div>

        {/* Image column */}
        <figure className="vision-figure">
          <div className="vision-image-wrap">
            <img
              src="/plantation.png"
              alt=""
              loading="lazy"
              draggable={false}
              className="vision-image"
            />
          </div>
          <figcaption
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              lineHeight: 1.55,
              color: 'var(--text-secondary)',
              marginTop: '0.875rem',
              maxWidth: '42ch',
            }}
          >
            Conceptual representation of the project&apos;s long-term cultivation ambition.
          </figcaption>
        </figure>
      </div>

      <style>{`
        .vision-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(2.5rem, 6vw, 5rem);
          align-items: start;
        }

        .vision-text {
          order: 1;
        }

        .vision-figure {
          order: 2;
          margin: 0;
          min-width: 0;
        }

        .vision-image-wrap {
          overflow: hidden;
          border: 1px solid var(--border-neutral);
        }

        .vision-image {
          width: 100%;
          height: auto;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          object-position: center 45%;
          display: block;
        }

        @media (min-width: 900px) {
          .vision-grid {
            grid-template-columns: 1fr 1fr;
            gap: clamp(3rem, 5vw, 5.5rem);
            align-items: center;
          }

          .vision-image {
            aspect-ratio: 5 / 4;
            object-position: center 40%;
          }
        }

        @media (max-width: 480px) {
          .vision-grid {
            gap: 2rem;
          }

          .vision-image {
            aspect-ratio: 16 / 11;
            object-position: center 35%;
          }
        }

        @media (max-width: 360px) {
          .vision-grid {
            gap: 1.75rem;
          }
        }
      `}</style>
    </section>
  )
}
