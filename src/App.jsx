
import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <a className="logo" href="#">Cloud<span>Nova.</span></a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-button" href="#contact">Get Started ↗</a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">✦ NEXT GENERATION CLOUD SOLUTIONS</div>
            <h1>Build Beyond<br />The <span>Cloud.</span></h1>
            <p>
              Empower your business with intelligent cloud solutions.
              Scale faster, innovate smarter and transform your digital future.
            </p>
            <div className="hero-actions">
              <a className="primary-btn" href="#services">Explore Services ↗</a>
              <a className="secondary-btn" href="#about">Discover More</a>
            </div>
            <div className="hero-note">✦ Secure. Scalable. Built for tomorrow.</div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="cloud-icon">☁</div>
            <div className="floating-card card-top">✦ Cloud Infrastructure</div>
            <div className="floating-card card-bottom">✓ Systems Operational</div>
            <div className="glow"></div>
          </div>
        </section>

        <section className="stats">
          <div><h2>99.9%</h2><p>Uptime Reliability</p></div>
          <div><h2>24/7</h2><p>Cloud Support</p></div>
          <div><h2>100%</h2><p>Scalable Solutions</p></div>
          <div><h2>∞</h2><p>Growth Possibilities</p></div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading">
            <span>WHAT WE DO</span>
            <h2>Powering Your Digital<br />Transformation</h2>
            <p>Everything you need to build, deploy and scale in the cloud.</p>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <div className="service-icon">☁</div>
              <h3>Cloud Computing</h3>
              <p>Flexible cloud infrastructure designed to grow with your business.</p>
              <a href="#contact">Learn more ↗</a>
            </article>
            <article className="service-card featured">
              <div className="service-icon">⌘</div>
              <h3>DevOps & CI/CD</h3>
              <p>Automate development and deployment with modern DevOps workflows.</p>
              <a href="#contact">Learn more ↗</a>
            </article>
            <article className="service-card">
              <div className="service-icon">◈</div>
              <h3>Cloud Security</h3>
              <p>Protect your digital assets with reliable security solutions.</p>
              <a href="#contact">Learn more ↗</a>
            </article>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="about-art">
            <div className="about-orbit">CLOUD<br /><span>NOVA</span></div>
          </div>
          <div className="about-content">
            <span>WHY CLOUDNOVA?</span>
            <h2>Your Vision.<br />Our <span>Technology.</span></h2>
            <p>We believe technology should make business simpler, faster and smarter. Our cloud-first approach helps organizations move forward with confidence.</p>
            <a className="primary-btn" href="#contact">Let's Connect ↗</a>
          </div>
        </section>

        <section className="contact section" id="contact">
          <span>READY TO TRANSFORM?</span>
          <h2>Let's Build Something<br /><span>Extraordinary.</span></h2>
          <p>Your next big idea deserves a powerful cloud foundation.</p>
          <a className="primary-btn" href="mailto:hello@cloudnova.example">Contact Our Team ↗</a>
        </section>
      </main>

      <footer>
        <a className="logo" href="#">Cloud<span>Nova.</span></a>
        <p>© 2026 CloudNova. Built for a smarter digital future.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
