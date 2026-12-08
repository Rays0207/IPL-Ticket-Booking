import { Link } from "react-router-dom";

const FEATURED_MATCHES = [
  {
    id: "rcb-csk",
    tag: "Season Opener Rivalry",
    team1: "RCB",
    team1Name: "Royal Challengers Bengaluru",
    team2: "CSK",
    team2Name: "Chennai Super Kings",
    venue: "M. Chinnaswamy Stadium, Bengaluru",
    date: "25 March 2026",
    time: "7:30 PM IST",
  },
  {
    id: "mi-kkr",
    tag: "Prime Night Clash",
    team1: "MI",
    team1Name: "Mumbai Indians",
    team2: "KKR",
    team2Name: "Kolkata Knight Riders",
    venue: "Wankhede Stadium, Mumbai",
    date: "28 March 2026",
    time: "7:30 PM IST",
  },
];

const HIGHLIGHTS = [
  {
    icon: "stadium",
    title: "Iconic IPL Stadiums",
    description:
      "Feel the roar under the floodlights at Wankhede Stadium and M. Chinnaswamy Stadium with crystal-clear stand options.",
  },
  {
    icon: "ticket",
    title: "General & VIP Stands",
    description:
      "Pick the electric energy of the General Stand or upgrade to the VIP Stand for premium matchday views.",
  },
  {
    icon: "history",
    title: "Instant Booking Records",
    description:
      "Reserve your seats in seconds and verify every confirmed booking anytime from your Booking History.",
  },
];

function FeatureIcon({ type }) {
  if (type === "stadium") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 10.5C3 7.46 7.03 5 12 5s9 2.46 9 5.5v5c0 2.49-4.03 4.5-9 4.5s-9-2.01-9-4.5v-5Z"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <ellipse
          cx="12"
          cy="10.5"
          rx="9"
          ry="3.5"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M7 4V2.5M12 3.5V2M17 4V2.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "ticket") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 8.5A2.5 2.5 0 0 1 6.5 6h11A2.5 2.5 0 0 1 20 8.5V10a2 2 0 1 0 0 4v1.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 15.5V14a2 2 0 1 0 0-4V8.5Z"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M14.5 6.5v11"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeDasharray="2.2 2.2"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 12.5 11.2 14.7 15.5 9.8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="4"
        y="4"
        width="16"
        height="16"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  );
}

function Home() {
  return (
    <main className="home-page">
      {/* Hero Section */}
      <section className="home-hero">
        <div className="home-hero-glow home-hero-glow-purple" aria-hidden="true" />
        <div className="home-hero-glow home-hero-glow-gold" aria-hidden="true" />

        <div className="home-container home-hero-grid">
          <div className="home-hero-content">
            <span className="home-badge">
              <span className="home-badge-dot" aria-hidden="true" />
              IPL 2026 Matchday Tickets
            </span>

            <h1 className="home-hero-title">
              Experience the Thrill of IPL Live
            </h1>

            <p className="home-hero-description">
              Book official IPL match tickets in seconds. Browse blockbuster
              stadium clashes, choose between General and VIP stands, and lock
              in your matchday seats for unforgettable cricket action under the
              lights.
            </p>

            <div className="home-hero-actions">
              <Link to="/matches" className="home-btn home-btn-primary">
                <span>Explore Matches</span>
                <svg
                  className="home-btn-arrow"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4.5 10h11m0 0-4-4m4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              <Link to="/booking" className="home-btn home-btn-secondary">
                Book Ticket Now
              </Link>
            </div>

            <div className="home-stats-row">
              <div className="home-stat-item">
                <strong>2026</strong>
                <span>Live Season</span>
              </div>
              <div className="home-stat-divider" aria-hidden="true" />
              <div className="home-stat-item">
                <strong>VIP &amp; General</strong>
                <span>Stand Choices</span>
              </div>
              <div className="home-stat-divider" aria-hidden="true" />
              <div className="home-stat-item">
                <strong>Instant</strong>
                <span>Seat Confirmation</span>
              </div>
            </div>
          </div>

          <aside className="home-hero-showcase" aria-label="Featured matchday pass">
            <div className="home-pass-card">
              <div className="home-pass-header">
                <span className="home-pass-pill">Featured Clash</span>
                <span className="home-pass-season">T20 Night</span>
              </div>

              <div className="home-pass-teams">
                <div className="home-team-chip">
                  <span className="home-team-code">RCB</span>
                  <span className="home-team-sub">Bengaluru</span>
                </div>
                <div className="home-vs-badge">VS</div>
                <div className="home-team-chip">
                  <span className="home-team-code">CSK</span>
                  <span className="home-team-sub">Chennai</span>
                </div>
              </div>

              <div className="home-pass-meta">
                <div className="home-pass-meta-row">
                  <span className="home-meta-label">Venue</span>
                  <span className="home-meta-value">
                    M. Chinnaswamy Stadium
                  </span>
                </div>
                <div className="home-pass-meta-row">
                  <span className="home-meta-label">Date</span>
                  <span className="home-meta-value">25 March 2026 • 7:30 PM</span>
                </div>
                <div className="home-pass-meta-row">
                  <span className="home-meta-label">Stands</span>
                  <span className="home-meta-value home-meta-gold">
                    General &amp; VIP Available
                  </span>
                </div>
              </div>

              <div className="home-pass-footer">
                <Link to="/matches" className="home-pass-link">
                  View All Fixtures
                </Link>
                <Link to="/booking" className="home-pass-action">
                  Reserve Seats
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Featured Matches Section */}
      <section className="home-section">
        <div className="home-container">
          <div className="home-section-header">
            <div>
              <span className="home-section-eyebrow">Upcoming Fixtures</span>
              <h2 className="home-section-title">Blockbuster Matchups</h2>
            </div>
            <Link to="/matches" className="home-text-link">
              See full schedule →
            </Link>
          </div>

          <div className="home-matches-grid">
            {FEATURED_MATCHES.map((match) => (
              <article key={match.id} className="home-match-card">
                <div className="home-match-top">
                  <span className="home-match-tag">{match.tag}</span>
                  <span className="home-match-time">{match.time}</span>
                </div>

                <h3 className="home-match-title">
                  <span>{match.team1}</span>
                  <span className="home-match-vs">vs</span>
                  <span>{match.team2}</span>
                </h3>

                <p className="home-match-teams-full">
                  {match.team1Name} vs {match.team2Name}
                </p>

                <div className="home-match-details">
                  <p>
                    <span className="home-detail-dot" aria-hidden="true" />
                    {match.venue}
                  </p>
                  <p>
                    <span className="home-detail-dot home-detail-dot-gold" aria-hidden="true" />
                    {match.date}
                  </p>
                </div>

                <div className="home-match-actions">
                  <Link to="/booking" className="home-card-btn">
                    Book Ticket
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="home-section home-section-alt">
        <div className="home-container">
          <div className="home-section-header home-section-header-center">
            <span className="home-section-eyebrow">Matchday Experience</span>
            <h2 className="home-section-title">
              Built for Every Cricket Fan
            </h2>
          </div>

          <div className="home-features-grid">
            {HIGHLIGHTS.map((item) => (
              <article key={item.title} className="home-feature-card">
                <div className="home-feature-icon">
                  <FeatureIcon type={item.icon} />
                </div>
                <h3 className="home-feature-title">{item.title}</h3>
                <p className="home-feature-text">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="home-section home-cta-section">
        <div className="home-container">
          <div className="home-cta-banner">
            <div className="home-cta-copy">
              <span className="home-section-eyebrow">Ready for First Ball?</span>
              <h2 className="home-cta-title">
                Grab Your Stand Before Seats Sell Out
              </h2>
              <p className="home-cta-text">
                Explore upcoming IPL fixtures, reserve tickets for your favorite
                stadium, or check your saved bookings anytime.
              </p>
            </div>
            <div className="home-cta-buttons">
              <Link to="/matches" className="home-btn home-btn-primary">
                Explore Matches
              </Link>
              <Link to="/history" className="home-btn home-btn-secondary">
                Booking History
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
