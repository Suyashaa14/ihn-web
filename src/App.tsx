import { useEffect, useState } from 'react';
import './App.css';

type Testimonial = {
  q: string;
  n: string;
  r: string;
};

const testimonials: Testimonial[] = [
  {
    q: '"IHN gave our family confidence again. The clinical quality is excellent, but what stands out most is how personal the care feels."',
    n: 'Aarati Karki',
    r: 'Daughter of Resident, Kathmandu',
  },
  {
    q: '"The transition from assisted living to nursing support was seamless. My father never felt displaced, and neither did we."',
    n: 'Sushil Adhikari',
    r: 'Family Member, Lalitpur',
  },
  {
    q: '"This is the first care residence in Nepal where I saw both medical rigor and emotional dignity handled equally well."',
    n: 'Dr. Neha Singh',
    r: 'Consulting Physician',
  },
];

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 5500);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const nodes = Array.from(document.querySelectorAll('.reveal'));
    nodes.forEach((node) => observer.observe(node));

    return () => {
      nodes.forEach((node) => observer.unobserve(node));
      observer.disconnect();
    };
  }, []);

  const goToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  const activeTestimonial = testimonials[testimonialIndex];

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-mark">IHN</div>
            <div>
              <h1>IHN</h1>
              <p>Continuum Care Residence</p>
            </div>
          </div>

          <nav className="nav">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#model">Care Model</a>
            <a href="#facility">Facilities</a>
            <a href="#contact">Contact</a>
          </nav>

          <button className="btn btn-gold" onClick={() => goToSection('contact')}>
            Book A Visit
          </button>
          <button id="menuBtn" className="mobile-toggle" onClick={() => setMobileOpen((prev) => !prev)}>
            Menu
          </button>
        </div>
      </header>

      <div id="mobileNav" className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
        <a href="#services" onClick={() => setMobileOpen(false)}>Services</a>
        <a href="#model" onClick={() => setMobileOpen(false)}>Care Model</a>
        <a href="#facility" onClick={() => setMobileOpen(false)}>Facilities</a>
        <a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
      </div>

      <section className="hero">
        <div className="hero-inner">
          <div className="reveal">
            <div className="eyebrow">Nepal&apos;s Advanced Elder Care Residence</div>
            <h2>
              Modern clinical care with the warmth of <em>home</em>.
            </h2>
            <p>
              IHN delivers Nepal&apos;s most complete senior-care continuum, from independent living to high-dependency
              nursing and palliative support, in one connected campus in Kathmandu.
            </p>
            <div className="hero-actions">
              <button className="btn btn-gold" onClick={() => goToSection('contact')}>
                Schedule Consultation
              </button>
              <button className="btn btn-outline" onClick={() => goToSection('services')}>
                Explore Services
              </button>
            </div>
          </div>

          <div className="hero-card reveal">
            <h3>Care That Evolves With You</h3>
            <p>No forced relocation when health needs change. Care plans adapt, families stay informed, and dignity stays central.</p>
            <div className="hero-metrics">
              <div className="metric">
                <b>24/7</b>
                <span>Clinical coverage and emergency response</span>
              </div>
              <div className="metric">
                <b>5</b>
                <span>Integrated levels of care under one roof</span>
              </div>
              <div className="metric">
                <b>96%</b>
                <span>Family trust and satisfaction benchmark</span>
              </div>
              <div className="metric">
                <b>15+</b>
                <span>Years of senior-care expertise in Nepal</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="dhaka"></div>

      <section id="about" className="section surface">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="kicker">About IHN</p>
              <h3>
                Built for <em>dignity</em>, designed for continuity.
              </h3>
            </div>
            <p className="lead">
              IHN was created to solve a core gap in Nepal&apos;s elder-care landscape: fragmented service. We combine
              medical rigor, rehabilitation, emotional wellbeing, and cultural familiarity in one coordinated residence.
            </p>
          </div>

          <div className="grid-3">
            <article className="card reveal">
              <div className="icon">01</div>
              <h4>Person-Centered Plans</h4>
              <p>Each resident has a multidisciplinary care plan reviewed regularly by physicians, nurses, therapists, and family.</p>
            </article>
            <article className="card reveal">
              <div className="icon">02</div>
              <h4>Clinical + Human Balance</h4>
              <p>Hospital-grade protocols are delivered in a calm, home-like setting that supports emotional and social wellbeing.</p>
            </article>
            <article className="card reveal">
              <div className="icon">03</div>
              <h4>Nepal-Relevant Care</h4>
              <p>Programs reflect local language, cuisine, family involvement, and community values rather than imported templates.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="kicker">Care Services</p>
              <h3>
                Five-level care <em>continuum</em>.
              </h3>
            </div>
            <p className="lead">Residents transition smoothly across levels of support without changing facilities, teams, or trusted routines.</p>
          </div>

          <div className="cards-5">
            <article className="care-card reveal">
              <strong>Independent Living</strong>
              <span>Autonomy-focused lifestyle with preventive wellness and optional support.</span>
            </article>
            <article className="care-card reveal">
              <strong>Assisted Living</strong>
              <span>Structured support for daily activities, medication, and mobility confidence.</span>
            </article>
            <article className="care-card reveal">
              <strong>Memory Care</strong>
              <span>Secure dementia-sensitive environment with cognitive engagement pathways.</span>
            </article>
            <article className="care-card reveal">
              <strong>Skilled Nursing</strong>
              <span>24/7 clinical oversight for complex medical needs and post-acute recovery.</span>
            </article>
            <article className="care-card reveal">
              <strong>Palliative Care</strong>
              <span>Comfort, symptom management, and family-centered guidance with dignity.</span>
            </article>
          </div>
        </div>
      </section>

      <section id="model" className="section surface">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="kicker">The IHN Model</p>
              <h3>
                One campus. One team. <em>Every stage.</em>
              </h3>
            </div>
            <p className="lead">Our model reduces transition stress by preserving relationships, routines, and care records as needs evolve.</p>
          </div>

          <div className="timeline">
            <article className="step reveal">
              <b>01</b>
              <h5>Independent</h5>
              <p>Community-first lifestyle and preventive care.</p>
            </article>
            <article className="step reveal">
              <b>02</b>
              <h5>Assisted</h5>
              <p>Support for ADLs and medication management.</p>
            </article>
            <article className="step reveal">
              <b>03</b>
              <h5>Memory</h5>
              <p>Cognitive-focused secure daily structure.</p>
            </article>
            <article className="step reveal">
              <b>04</b>
              <h5>Nursing</h5>
              <p>High-dependency monitoring and interventions.</p>
            </article>
            <article className="step reveal">
              <b>05</b>
              <h5>Palliative</h5>
              <p>Comfort and family support at every step.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="facility" className="section">
        <div className="container">
          <div className="band reveal">
            <div>
              <p className="kicker band-kicker">Facilities</p>
              <h3>Spaces engineered for healing and calm.</h3>
              <p>
                From physiotherapy suites and nurse-call smart systems to sensory gardens and quiet reflection zones,
                every area supports recovery and quality of life.
              </p>
            </div>
            <div className="hero-metrics">
              <div className="metric">
                <b>1:1</b>
                <span>Personalized therapy sessions</span>
              </div>
              <div className="metric">
                <b>Smart</b>
                <span>Nurse-call and monitoring integration</span>
              </div>
              <div className="metric">
                <b>Safe</b>
                <span>Mobility-friendly and barrier-free design</span>
              </div>
              <div className="metric">
                <b>Calm</b>
                <span>Low-noise, low-stress environment planning</span>
              </div>
            </div>
          </div>

          <div className="testimonial reveal">
            <p className="quote" id="quoteText">{activeTestimonial.q}</p>
            <div className="person" id="quoteName">{activeTestimonial.n}</div>
            <div className="role" id="quoteRole">{activeTestimonial.r}</div>
            <div className="dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === testimonialIndex ? 'active' : ''}`}
                  onClick={() => setTestimonialIndex(index)}
                  aria-label={`Show testimonial ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section surface">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="kicker">Contact</p>
              <h3>
                Let us guide your next <em>care decision</em>.
              </h3>
            </div>
            <p className="lead">Schedule a private walkthrough, clinical consultation, or family care planning call with our team.</p>
          </div>

          <div className="contact-wrap">
            <div className="panel reveal">
              <div className="field">
                <label>Full Name</label>
                <input type="text" placeholder="Enter full name" />
              </div>
              <div className="field">
                <label>Email</label>
                <input type="email" placeholder="name@example.com" />
              </div>
              <div className="field">
                <label>Phone</label>
                <input type="tel" placeholder="+977 ..." />
              </div>
              <div className="field">
                <label>Care Requirement</label>
                <select>
                  <option>Select one</option>
                  <option>Independent / Assisted</option>
                  <option>Memory Care</option>
                  <option>Skilled Nursing</option>
                  <option>Palliative Care</option>
                </select>
              </div>
              <div className="field">
                <label>Message</label>
                <textarea placeholder="Tell us briefly about your care needs"></textarea>
              </div>
              <button className="btn btn-gold full">Request Consultation</button>
            </div>

            <div className="panel reveal">
              <h4 className="serif panel-title">Visit IHN Kathmandu</h4>
              <p className="panel-copy">
                Our admissions and clinical team is available for guided tours and family meetings throughout the week.
              </p>
              <div className="panel-meta">
                <p>
                  <strong>Address:</strong> Bansbari, Kathmandu Metropolitan, Nepal
                </p>
                <p>
                  <strong>Phone:</strong> +977 1-XXXXXXX
                </p>
                <p>
                  <strong>Emergency:</strong> 24/7 response line
                </p>
                <p>
                  <strong>Email:</strong> care@ihn.com.np
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h2 className="serif footer-brand">IHN</h2>
              <p className="footer-copy">
                Nepal&apos;s integrated continuum care residence, advancing elder-care quality through clinical excellence
                and human-centered living.
              </p>
            </div>
            <div>
              <h4>Explore</h4>
              <a href="#about">About IHN</a>
              <a href="#services">Care Services</a>
              <a href="#model">Care Model</a>
              <a href="#facility">Facilities</a>
            </div>
            <div>
              <h4>Accreditations</h4>
              <p>Nepal Medical Council aligned</p>
              <p>International care protocols</p>
              <p>Continuous quality audits</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 IHN Continuum Care Residence. All rights reserved.</span>
            <span>Designed for dignity, built for continuity.</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
