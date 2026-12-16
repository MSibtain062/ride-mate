const benefits = [
  {
    number: "01",
    title: "Go together",
    description:
      "Find a seat or share yours. Connect with people heading your way.",
  },
  {
    number: "02",
    title: "Keep it simple",
    description:
      "Clear plans, easy coordination, and fewer things to figure out.",
  },
  {
    number: "03",
    title: "Make the miles count",
    description:
      "Split the journey, share the cost, and make every trip feel lighter.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a aria-label="Ride Mate home" className="brand" href="#">
          <span aria-hidden="true" className="brand-mark">
            R
          </span>
          <span>ride mate</span>
        </a>
        <nav aria-label="Main navigation" className="nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#why-ride-mate">Why Ride Mate</a>
        </nav>
        <a className="header-cta" href="#get-started">
          Get started <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section aria-labelledby="hero-title" className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span aria-hidden="true" className="eyebrow-dot" />
            A better way to get there
          </p>
          <h1 id="hero-title">
            The best part
            <br />
            of the trip is
            <br />
            <span>who you share it with.</span>
          </h1>
          <p className="hero-description">
            Find your people, share the ride, and make getting there part of
            the adventure.
          </p>
          <a className="primary-cta" href="#get-started">
            Find your ride <span aria-hidden="true">→</span>
          </a>
          <div className="hero-note">
            <span aria-hidden="true" className="note-line" />
            Good journeys start together.
          </div>
        </div>

        <div aria-label="Illustration of a road leading toward the horizon" className="journey-art" role="img">
          <div className="sun" />
          <div className="horizon horizon-back" />
          <div className="horizon horizon-front" />
          <div className="road">
            <span className="road-mark road-mark-one" />
            <span className="road-mark road-mark-two" />
            <span className="road-mark road-mark-three" />
          </div>
          <div className="art-label">
            <span className="art-label-icon" aria-hidden="true">✳</span>
            <span>
              <strong>More than a ride</strong>
              <small>It’s a shared journey.</small>
            </span>
          </div>
          <span aria-hidden="true" className="art-coordinate">34° 03′ N&nbsp; · &nbsp;118° 15′ W</span>
        </div>

        <div aria-hidden="true" className="hero-index">
          <span>01</span>
          <span className="index-rule" />
          <span>03</span>
        </div>
      </section>

      <section aria-label="Ride Mate benefits" className="benefit-strip" id="why-ride-mate">
        <p className="strip-heading">A little better<br />every mile.</p>
        {benefits.map((benefit) => (
          <article className="benefit" key={benefit.number}>
            <span className="benefit-number">{benefit.number}</span>
            <div>
              <h2>{benefit.title}</h2>
              <p>{benefit.description}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="closing" id="how-it-works">
        <span aria-hidden="true" className="closing-spark">✳</span>
        <p>Wherever you’re going,</p>
        <h2>let’s get there together.</h2>
        <a id="get-started" className="closing-link" href="mailto:hello@ridemate.app">
          Start your journey <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="site-footer">
        <a aria-label="Ride Mate home" className="footer-brand" href="#">
          <span aria-hidden="true" className="brand-mark">R</span>
          <span>ride mate</span>
        </a>
        <p>Better journeys, shared.</p>
        <span>© {new Date().getFullYear()} Ride Mate</span>
      </footer>
    </main>
  );
}
