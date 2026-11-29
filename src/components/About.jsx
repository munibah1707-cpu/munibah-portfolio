function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-label">About Me</p>
          <h2>Learning, building, and growing through real projects.</h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p>
              I&apos;m Munibah, a frontend and full-stack developer focused on
              building responsive, reliable, and interactive web experiences.
            </p>

            <p>
              I&apos;m currently studying BS Business Analytics while continuing
              to build hands-on applications across React, JavaScript, REST APIs,
              and backend workflows with Node.js, Express, and SQLite.
            </p>

            <p>
              I enjoy turning ideas and client concepts into functional
              interfaces and solving real engineering problems along the way.
            </p>

            <a
              href="https://www.linkedin.com/in/munibah-shehzad-9b9770369/"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Connect with me on LinkedIn ↗
            </a>
          </div>

          <div className="about-highlight">
            <div className="highlight-item">
              <span className="highlight-number">10</span>
              <span className="highlight-text">Projects built</span>
            </div>

            <div className="highlight-item">
              <span className="highlight-number">08</span>
              <span className="highlight-text">React applications</span>
            </div>

            <div className="highlight-item">
              <span className="highlight-number">∞</span>
              <span className="highlight-text">Things still to learn</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
