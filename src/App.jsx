import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  useEffect(() => {
    const originalOverflow = document.body.style.overflow

    if (mobileNavOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = originalOverflow
    }

    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [mobileNavOpen])


  const faqItems = [
    {
      question: 'Do I need to change my POS or software?',
      answer:
        'Usually not. Our first option is always to work with what you already use. If a change would clearly save you time or money, we will show you why and let you decide.',
    },
    {
      question: 'How much of my time will this take?',
      answer:
        'Expect a 60–90 minute audit call or visit, plus one or two shorter check-ins during build. We do the configuration work in the background so you can stay focused on serving customers.',
    },
    {
      question: 'What if my data is messy?',
      answer:
        'That is normal. We include a basic cleanup and structure step in every project so your dashboards and automations start from a clean foundation.',
    },
    {
      question: 'Can you work with my accountant or bookkeeper?',
      answer:
        'Yes. We are happy to align dashboards and reports with how your accountant currently looks at your numbers.',
    },
    {
      question: 'Is there any long-term contract?',
      answer:
        'The operating system build is a one-time project with a clear scope and price. Ongoing support, if you choose it, is month-to-month.',
    },
  ]

  const scrollToId = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleNavClick = (id) => {
    scrollToId(id)
    setMobileNavOpen(false)
  }

  const handlePrimaryCtaClick = () => {
    scrollToId('contact')
    setMobileNavOpen(false)
  }

  const toggleFaqItem = (index) => {
    if (openFaqIndex === index) {
      setOpenFaqIndex(-1)
    } else {
      setOpenFaqIndex(index)
    }
  }

  return (
    <div className="page">
      {/* Sticky Navigation */}
      <header className="site-header">
        <div className="container site-header-inner">
          <div className="logo-block">
            <div className="logo-main">The LBE</div>
            <div className="logo-sub">Local Business Enablement</div>
          </div>

          <nav className="site-nav">
            <button
              type="button"
              className="nav-link"
              onClick={() => handleNavClick('why')}
            >
              Why this matters
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => handleNavClick('system')}
            >
              System blueprint
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => handleNavClick('process')}
            >
              Process
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => handleNavClick('results')}
            >
              Results
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => handleNavClick('pricing')}
            >
              Pricing
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => handleNavClick('about')}
            >
              About
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => handleNavClick('faq')}
            >
              FAQ
            </button>
          </nav>

          <div className="nav-cta">
            <a href="tel:14035550123" className="nav-call">
              Call: (403) 555-0123
            </a>
            <button
              type="button"
              className="btn btn-primary nav-primary-btn"
              onClick={handlePrimaryCtaClick}
            >
              Book a System Assessment
            </button>
          </div>

          <button
            type="button"
            className="nav-toggle"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open navigation menu"
          >
            <span className="nav-toggle-line" />
            <span className="nav-toggle-line" />
            <span className="nav-toggle-line" />
          </button>
        </div>

        {mobileNavOpen && (
          <div className="mobile-menu">
            <div className="container mobile-menu-inner">
              <div className="mobile-menu-header">
                <div className="logo-main mobile-logo">The LBE</div>
                <button
                  type="button"
                  className="mobile-menu-close"
                  onClick={() => setMobileNavOpen(false)}
                  aria-label="Close navigation menu"
                >
                  ×
                </button>
              </div>
              <div className="mobile-menu-links">
                <button
                  type="button"
                  className="mobile-menu-link"
                  onClick={() => handleNavClick('why')}
                >
                  Why this matters
                </button>
                <button
                  type="button"
                  className="mobile-menu-link"
                  onClick={() => handleNavClick('system')}
                >
                  System blueprint
                </button>
                <button
                  type="button"
                  className="mobile-menu-link"
                  onClick={() => handleNavClick('process')}
                >
                  Process
                </button>
                <button
                  type="button"
                  className="mobile-menu-link"
                  onClick={() => handleNavClick('results')}
                >
                  Results
                </button>
                <button
                  type="button"
                  className="mobile-menu-link"
                  onClick={() => handleNavClick('pricing')}
                >
                  Pricing
                </button>
                <button
                  type="button"
                  className="mobile-menu-link"
                  onClick={() => handleNavClick('about')}
                >
                  About
                </button>
                <button
                  type="button"
                  className="mobile-menu-link"
                  onClick={() => handleNavClick('faq')}
                >
                  FAQ
                </button>
              </div>
              <div className="mobile-menu-footer">
                <button
                  type="button"
                  className="btn btn-primary mobile-primary-btn"
                  onClick={handlePrimaryCtaClick}
                >
                  Book a System Assessment
                </button>
                <div className="mobile-menu-call">
                  Prefer to call? <a href="tel:14035550123">(403) 555-0123</a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section id="hero" className="section section-hero">
          <div className="container hero-inner">
            <div className="hero-left">
              <div className="eyebrow">LOCAL BUSINESS OPERATING SYSTEM</div>
              <h1 className="hero-title">
                Build a calm, predictable system behind your shop.
              </h1>
              <p className="hero-subtitle">
                The LBE turns your POS, booking tools and spreadsheets into one
                operating system — with dashboards, automations and routines
                designed for owner-operated cafés, salons, clinics and shops.
              </p>
              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handlePrimaryCtaClick}
                >
                  Book a System Assessment
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => handleNavClick('system')}
                >
                  See the system blueprint
                </button>
              </div>
              <p className="hero-trust">
                In-person or remote within Calgary. No new software forced on
                you — we start with what you already use.
              </p>
            </div>

            <div className="hero-right">
              <div className="snapshot-card">
                <div className="snapshot-top">
                  <div className="snapshot-title">Today&apos;s control room</div>
                  <div className="snapshot-pill">
                    <span className="snapshot-pill-dot" />
                    <span className="snapshot-pill-text">Stable</span>
                  </div>
                </div>

                <div className="snapshot-mini-grid">
                  <div className="snapshot-mini-card">
                    <div className="mini-label">TODAY</div>
                    <div className="mini-metric">CA$ 4,260</div>
                    <div className="mini-sub">↑ 19% vs last week</div>
                    <div className="mini-progress">
                      <div className="mini-progress-fill" />
                    </div>
                  </div>
                  <div className="snapshot-mini-card">
                    <div className="mini-label">RETURNING</div>
                    <div className="mini-metric">43%</div>
                    <div className="mini-sub">↑ 9 pts after review flow</div>
                    <div className="mini-avatars">
                      <div className="mini-avatar">SK</div>
                      <div className="mini-avatar">ML</div>
                      <div className="mini-avatar">JC</div>
                    </div>
                  </div>
                </div>

                <div className="snapshot-chart-header">
                  <div className="chart-label">Last 7 days</div>
                  <div className="chart-pill">
                    <span className="chart-pill-active">Sales</span>
                    <span className="chart-pill-muted">· Visits</span>
                  </div>
                </div>

                <div className="snapshot-chart">
                  <div className="chart-bars">
                    <div className="chart-bar chart-bar-1" />
                    <div className="chart-bar chart-bar-2" />
                    <div className="chart-bar chart-bar-3" />
                    <div className="chart-bar chart-bar-4" />
                    <div className="chart-bar chart-bar-5" />
                    <div className="chart-bar chart-bar-6" />
                    <div className="chart-bar chart-bar-7" />
                  </div>
                  <div className="chart-days">
                    <span>M</span>
                    <span>T</span>
                    <span>W</span>
                    <span>T</span>
                    <span>F</span>
                    <span>S</span>
                    <span>S</span>
                  </div>
                </div>

                <div className="snapshot-footer">
                  <div className="snapshot-footer-text">
                    Next action: 7 review requests go out at 7:30 pm.
                  </div>
                  <button type="button" className="snapshot-footer-link">
                    View operating checklist
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who this is for */}
        <section id="who" className="section section-who">
          <div className="container">
            <p className="who-text">
              Built for owner-operators who want numbers, not noise.
            </p>
            <div className="chip-row">
              <div className="chip">Cafés &amp; coffee shops</div>
              <div className="chip">Salons, clinics &amp; studios</div>
              <div className="chip">Retail &amp; local service businesses</div>
            </div>
          </div>
        </section>

        {/* Why this matters */}
        <section id="why" className="section section-why">
          <div className="container split-layout">
            <div className="split-left">
              <div className="eyebrow">THE REAL PROBLEM</div>
              <h2 className="section-title">
                Your tools don&apos;t talk. You&apos;re stuck in the middle.
              </h2>
              <p className="section-description">
                You already have a POS, booking tools, email and spreadsheets.
                But none of them see the whole picture. You end up reconciling
                reports, chasing staff for updates and guessing what is actually
                working.
              </p>
              <ul className="problem-list">
                <li>No single place to see customers, visits and revenue together.</li>
                <li>
                  Reports from your POS, accountant and marketing all disagree.
                </li>
                <li>
                  Staff ask you for decisions because nothing is written down as
                  a routine.
                </li>
                <li>
                  Marketing gets done &apos;when there is time&apos;, not as a
                  system.
                </li>
              </ul>
            </div>

            <div className="split-right">
              <div className="card testimonial-card">
                <div className="card-label">OWNER QUOTE</div>
                <p className="testimonial-quote">
                  “Every week I was exporting data from the POS, my booking app
                  and our Google reviews into separate spreadsheets. I still
                  felt blind.”
                </p>
                <p className="testimonial-name">
                  — Sarah K., café owner in Calgary
                </p>
                <p className="testimonial-footnote">
                  The LBE exists to remove that blind spot by building a real
                  operating system around your business.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* System blueprint */}
        <section id="system" className="section section-system">
          <div className="container">
            <div className="section-header-center">
              <div className="eyebrow">SYSTEM BLUEPRINT</div>
              <h2 className="section-title">
                One operating system, four connected layers.
              </h2>
              <p className="section-description section-description-center">
                We don&apos;t install yet another app. We design a layered
                system around your existing tools — so you can see, measure and
                improve your whole business from one place.
              </p>
            </div>

            <div className="system-grid">
              <div className="card system-card">
                <div className="card-label">LAYER 1</div>
                <h3 className="card-title">Data &amp; Sources</h3>
                <p className="card-body">
                  We map and connect the systems you already use — POS, booking,
                  online shop, spreadsheets, marketing tools — so they can feed
                  one clean dataset.
                </p>
                <ul className="card-list">
                  <li>Audit of current tools and exports.</li>
                  <li>Design of a simple, repeatable data flow.</li>
                  <li>Set up of secure, centralized data store.</li>
                </ul>
              </div>

              <div className="card system-card">
                <div className="card-label">LAYER 2</div>
                <h3 className="card-title">Dashboards &amp; Insights</h3>
                <p className="card-body">
                  Owner-friendly dashboards that show sales, visits, customers
                  and key KPIs in one place — without needing to be a data
                  analyst.
                </p>
                <ul className="card-list">
                  <li>Daily and weekly performance views.</li>
                  <li>Top products, services and segments.</li>
                  <li>
                    Simple KPIs: repeat rate, average ticket, time-of-day.
                  </li>
                </ul>
              </div>

              <div className="card system-card">
                <div className="card-label">LAYER 3</div>
                <h3 className="card-title">Automations &amp; Journeys</h3>
                <p className="card-body">
                  We design journeys around real customers — new, regular,
                  lapsed — and automate the pieces that should always happen.
                </p>
                <ul className="card-list">
                  <li>Review, birthday and win-back flows.</li>
                  <li>Follow-up after first visit or trial.</li>
                  <li>Opt-in email or SMS with clear consent.</li>
                </ul>
              </div>

              <div className="card system-card">
                <div className="card-label">LAYER 4</div>
                <h3 className="card-title">Routines &amp; Playbooks</h3>
                <p className="card-body">
                  Clear checklists, responsibilities and rhythms so your team
                  knows what to do daily, weekly and monthly.
                </p>
                <ul className="card-list">
                  <li>Opening, closing and prep routines.</li>
                  <li>Inventory, supplier and maintenance reminders.</li>
                  <li>Simple written playbook for you and your team.</li>
                </ul>
              </div>
            </div>

            <p className="system-footnote">
              Together, these layers become your Local Business Operating
              System.
            </p>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="section section-process">
          <div className="container">
            <div className="section-header-center">
              <div className="eyebrow">HOW WE WORK</div>
              <h2 className="section-title">
                From audit to operating system in 4 steps.
              </h2>
              <p className="section-description section-description-center">
                Most projects take 2–4 weeks. We do the heavy lifting; you stay
                focused on serving customers.
              </p>
            </div>

            <div className="process-steps">
              <div className="process-step">
                <div className="step-header">
                  <div className="step-badge">1</div>
                  <div className="step-meta">Day 0–5</div>
                </div>
                <h3 className="step-title">Audit &amp; Map</h3>
                <p className="step-body">
                  We sit down with you (on-site or video) and list every tool
                  that touches your customers and revenue. We map how data flows
                  today and where it breaks.
                </p>
              </div>

              <div className="process-step">
                <div className="step-header">
                  <div className="step-badge">2</div>
                  <div className="step-meta">Day 5–10</div>
                </div>
                <h3 className="step-title">Design the OS</h3>
                <p className="step-body">
                  We sketch your operating system — data flows, dashboards,
                  automations and routines — and review it with you in plain
                  language before we build.
                </p>
              </div>

              <div className="process-step">
                <div className="step-header">
                  <div className="step-badge">3</div>
                  <div className="step-meta">Day 10–20</div>
                </div>
                <h3 className="step-title">Build &amp; Connect</h3>
                <p className="step-body">
                  We configure dashboards, connect exports, set up automations
                  and build your operating checklists. You get a test version to
                  click through.
                </p>
              </div>

              <div className="process-step">
                <div className="step-header">
                  <div className="step-badge">4</div>
                  <div className="step-meta">Day 20+</div>
                </div>
                <h3 className="step-title">Train &amp; Iterate</h3>
                <p className="step-body">
                  We train you and your key staff, refine the setup based on
                  real-world use and optionally stay with you for monthly
                  support.
                </p>
              </div>
            </div>

            <div className="process-cta">
              <p className="process-cta-text">
                Want us to map your operating system?
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handlePrimaryCtaClick}
              >
                Book a System Assessment
              </button>
            </div>
          </div>
        </section>

        {/* Results */}
        <section id="results" className="section section-results">
          <div className="container split-layout">
            <div className="split-left">
              <div className="eyebrow">RESULTS</div>
              <h2 className="section-title">From “I hope” to “I know”.</h2>
              <p className="section-description">
                Every business is different, but patterns repeat: clear numbers,
                better repeat business and fewer surprises. We track results
                with you, not just “set and forget”.
              </p>
              <ul className="results-list">
                <li>Single daily view of sales, visits and key KPIs.</li>
                <li>
                  Repeat visits and review volume trending up, not random.
                </li>
                <li>
                  Owner time freed from reporting and chasing updates.
                </li>
              </ul>
            </div>

            <div className="split-right metrics-column">
              <div className="card metric-card">
                <div className="metric-dot" />
                <div className="metric-label">REPORTING TIME</div>
                <div className="metric-value">2–4 hrs/week saved</div>
                <p className="metric-text">
                  Typical cut in owner reporting time once dashboards and
                  routines are in place.
                </p>
              </div>

              <div className="card metric-card">
                <div className="metric-dot" />
                <div className="metric-label">REPEAT VISITS</div>
                <div className="metric-value">+10–25%</div>
                <p className="metric-text">
                  Common uplift in repeat visits after basic customer journeys
                  and review flows are set up.
                </p>
              </div>

              <div className="card metric-card">
                <div className="metric-dot" />
                <div className="metric-label">OWNER CONFIDENCE</div>
                <div className="metric-value">1 clear control room</div>
                <p className="metric-text">
                  One place to see what is happening today and what is scheduled
                  next.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="section section-pricing">
          <div className="container">
            <div className="section-header-center">
              <div className="eyebrow">PRICING</div>
              <h2 className="section-title">
                Clear pricing, scoped around your complexity.
              </h2>
              <p className="section-description section-description-center">
                Most full operating system projects start between CA$2,500 and
                CA$5,000. Smaller engagements are possible if you just need one
                layer — like dashboards or automations.
              </p>
            </div>

            <div className="pricing-grid">
              <div className="card pricing-card">
                <div className="pricing-badge">MOST CHOSEN</div>
                <h3 className="pricing-title">Full Operating System</h3>
                <div className="pricing-price">
                  From <span>CA$2,500</span> one-time
                </div>
                <div className="pricing-note">
                  Typical timeline 2–4 weeks.
                </div>
                <ul className="pricing-list">
                  <li>Full audit &amp; system design</li>
                  <li>Data &amp; sources layer</li>
                  <li>Dashboards &amp; insights layer</li>
                  <li>Automations &amp; journeys layer</li>
                  <li>Routines &amp; playbook layer</li>
                  <li>Team training session</li>
                </ul>
                <button
                  type="button"
                  className="btn btn-primary pricing-btn"
                  onClick={handlePrimaryCtaClick}
                >
                  Book a System Assessment
                </button>
                <p className="pricing-subtext">
                  We will review your tools and give you a fixed, written quote.
                </p>
              </div>

              <div className="card pricing-card">
                <h3 className="pricing-title">Ongoing System Support</h3>
                <div className="pricing-price">
                  From <span>CA$150/month</span>
                </div>
                <div className="pricing-note">
                  Month-to-month, optional.
                </div>
                <ul className="pricing-list">
                  <li>Monthly dashboard review</li>
                  <li>Campaign or journey tweaks</li>
                  <li>New routine or checklist design</li>
                  <li>Quarterly strategy call</li>
                </ul>
                <button
                  type="button"
                  className="btn btn-secondary pricing-btn"
                  onClick={handlePrimaryCtaClick}
                >
                  Talk about support
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section section-about">
          <div className="container split-layout">
            <div className="split-left">
              <div className="eyebrow">ABOUT THE LBE</div>
              <h2 className="section-title">Systems people for local businesses.</h2>
              <p className="section-description">
                The LBE is a Calgary-based team that bridges the gap between
                software, numbers and day-to-day operations. We have worked with
                owner-operators who were drowning in tools but starving for
                clarity.
              </p>
              <p className="section-description">
                We do not sell licenses for a single platform. We design the
                operating system that is right for your business, then use the
                tools you already have — plus a few carefully chosen additions
                if they truly help.
              </p>
              <ul className="about-list">
                <li>We speak POS, CRM, spreadsheets and people.</li>
                <li>We care more about weekly rhythms than shiny features.</li>
                <li>We measure success in repeat customers and calm owners.</li>
              </ul>
            </div>

            <div className="split-right people-column">
              <div className="person-row">
                <div className="person-avatar">EM</div>
                <div className="person-text">
                  <div className="person-name">
                    Elnar Mammadli — Systems Architect
                  </div>
                  <div className="person-role">
                    Designs your operating blueprint and keeps everything
                    grounded in your business reality, not software demos.
                  </div>
                </div>
              </div>

              <div className="person-row">
                <div className="person-avatar">RB</div>
                <div className="person-text">
                  <div className="person-name">
                    Rashad Bayramov — Data &amp; Automation Lead
                  </div>
                  <div className="person-role">
                    Builds your dashboards, data flows and automations so they
                    stay reliable, not fragile.
                  </div>
                </div>
              </div>

              <div className="person-row">
                <div className="person-avatar">JH</div>
                <div className="person-text">
                  <div className="person-name">Jyul H. — Client Operations</div>
                  <div className="person-role">
                    Keeps communication clear, timelines realistic and turns the
                    system into simple routines for your team.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="section section-testimonials">
          <div className="container">
            <div className="section-header-center">
              <div className="eyebrow">OWNER VOICES</div>
              <h2 className="section-title">
                “I finally know what&apos;s going on.”
              </h2>
              <p className="section-description section-description-center">
                These are the kinds of comments we aim for after a project is
                live.
              </p>
            </div>

            <div className="testimonials-grid">
              <div className="card testimonial-card-alt">
                <div className="quote-mark">“</div>
                <p className="testimonial-quote-alt">
                  Before, I had three sets of numbers and no idea which one to
                  trust. Now I have one dashboard and one weekly routine — it is
                  boring in the best way.
                </p>
                <p className="testimonial-name-alt">
                  — Michael L., salon owner
                </p>
              </div>

              <div className="card testimonial-card-alt">
                <div className="quote-mark">“</div>
                <p className="testimonial-quote-alt">
                  They did not push a new platform. They listened, mapped what
                  we had and quietly built the system around it. Our staff now
                  know what a “good day” looks like.
                </p>
                <p className="testimonial-name-alt">
                  — Anna P., clinic director
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section section-faq">
          <div className="container">
            <div className="section-header-center">
              <div className="eyebrow">FAQ</div>
              <h2 className="section-title">Questions owners often ask us.</h2>
              <p className="section-description section-description-center">
                If you do not see your question here, mention it when you book
                your System Assessment.
              </p>
            </div>

            <div className="faq-list">
              {faqItems.map((item, index) => (
                <div
                  key={item.question}
                  className={
                    openFaqIndex === index
                      ? 'faq-item faq-item-open'
                      : 'faq-item'
                  }
                >
                  <button
                    type="button"
                    className="faq-header"
                    onClick={() => toggleFaqItem(index)}
                  >
                    <span className="faq-question">{item.question}</span>
                    <span className="faq-chevron">
                      <span className="faq-chevron-icon">⌄</span>
                    </span>
                  </button>
                  <div className="faq-body">
                    <p>{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact / Final CTA */}
        <section id="contact" className="section section-contact">
          <div className="contact-background">
            <div className="container">
              <div className="contact-inner">
                <div className="eyebrow contact-eyebrow">GET STARTED</div>
                <h2 className="section-title contact-title">
                  Book your System Assessment.
                </h2>
                <p className="section-description contact-description">
                  We will look at your current tools, map your operating system
                  and show you what we would build — with a clear scope,
                  timeline and quote. No obligation.
                </p>

                <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
                  <div className="field-group">
                    <label className="field-label" htmlFor="name">
                      Your name
                    </label>
                    <input
                      id="name"
                      type="text"
                      className="field-input"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="business">
                      Business name
                    </label>
                    <input
                      id="business"
                      type="text"
                      className="field-input"
                      placeholder="Example Café"
                    />
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="field-input"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="phone">
                      Phone number
                    </label>
                    <input
                      id="phone"
                      type="text"
                      className="field-input"
                      placeholder="(403) 555-0123"
                    />
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="business-type">
                      What kind of business do you run?
                    </label>
                    <input
                      id="business-type"
                      type="text"
                      className="field-input"
                      placeholder="Café, salon, clinic, shop…"
                    />
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="headache">
                      What&apos;s the biggest headache you&apos;d like to fix?
                    </label>
                    <textarea
                      id="headache"
                      className="field-textarea"
                      rows="4"
                      placeholder="Describe what is hardest to keep on top of today."
                    />
                  </div>

                  <button type="submit" className="btn btn-primary contact-btn">
                    Book my System Assessment
                  </button>
                </form>

                <div className="contact-meta">
                  <div className="contact-meta-item">
                    Prefer to call? <a href="tel:14035550123">(403) 555-0123</a>
                  </div>
                  <div className="contact-meta-item contact-meta-right">
                    Typical response time: within 1 business day.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-top">
            <div className="footer-left">
              <div className="footer-logo">The LBE</div>
              <div className="footer-text">
                LBE Inc. · Local Business Enablement · Calgary, Alberta
              </div>
            </div>
            <div className="footer-right">
              <a href="#" className="footer-link">
                Privacy Policy
              </a>
              <a href="#" className="footer-link">
                Terms
              </a>
              <a href="mailto:hello@thelbe.ca" className="footer-link">
                Contact: hello@thelbe.ca
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            © {new Date().getFullYear()} LBE Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
