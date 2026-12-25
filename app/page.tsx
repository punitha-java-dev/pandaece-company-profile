import Image from "next/image";
import type { ReactNode } from "react";
import ActivityToast from "./components/activity-toast";
import CeoCard from "./components/ceo-card";
import CursorTrail from "./components/cursor-trail";
import MarketingComparison from "./components/marketing-comparison";
import ServiceCarousel from "./components/service-carousel";

const performanceServices = [
  {
    title: "Performance Marketing",
    description: "Google Ads, Meta Ads and lead generation.",
    image:
      "https://images.openai.com/static-rsc-4/iPVM0WESXvYkGNmQ050WyzLkbHEtrmrdndvgxjG499b5BjKqm0-DfdUGrUINIPQauAQOHdLMrXmPuTz46C_WhZdqcnnSRpihpqJKFVpeKa_7twfXNHRh7oX_lL6K4wCjpq308UBbdf2gT1EIblOv-V2RppuHg-0PDGdKprMCKDo?purpose=inline",
  },
  {
    title: "SEO & Digital Marketing",
    description: "Search visibility, traffic and online growth.",
    image:
      "https://images.openai.com/static-rsc-4/thMdrXmHDoPJrB3Hh_LbeX7-RRmRWpUIwDOglqqp-VcaQpzg3tgDwFmBjBWUpzMNHGQrH4OgWxfVbC74weH8TuxfqSXtJlg2yIuuflPHcRDiOVO6FFOAOqoowhh6bLSr07SOKxS1dyEdPowUIZycrfQl6yE690fNIcL3oHGCZNs?purpose=inline",
  },
  {
    title: "Website Development",
    description: "Websites, landing pages and eCommerce solutions.",
    image:
      "https://images.openai.com/static-rsc-4/McIDNSxW7h8Lx3j0QAgTS1e-nvFTdfFVk92cXRITZkwB5527DUqEswdo4WbBfYa1VQgZk6kXiDeNhXIm_8V1w3MWTTE1xcLF4lMVSyudbWGr1-hCkbrvnzqDEhR9CFov4C1lUGK99ToT2aunhq7K4OMGZEBqBau6AOYkfjbmtis?purpose=inline",
  },
  {
    title: "CRM Solutions",
    description: "Lead management and customer relationship solutions.",
    image:
      "https://images.openai.com/static-rsc-4/elTtntOwPmThc6sSYNCtIDfusaLbuGQiXvaDrflH1kQYG35vmSIeC2V6AfejucbtZPFafI8F_JxKFzZ1p54ThEF-8yx3xyewR5ELw1JxEwJ7Laz1-hlxe9cJBHZ6H5T6xSyCo8DQVX8TdFSUON0yoorbOVv-OG_l2u4e6my9yMI?purpose=inline",
  },
  {
    title: "Marketing Automation",
    description: "Automated communication and business workflows.",
    image:
      "https://images.openai.com/static-rsc-4/ACK57BCNq1ELwSqfrYO1mv8r3yp2irGrHF07vDmI_wWXjXSLmPUC-nrwQBvfhT7U63Bmiy1PbpwxKqtYWtFMa3wOG6RDgoZuyug1mp5vf0N9fKAvf6ovA7nc7mLXov-8RPCMto1jDiicQ-fM_VL7oLAX0Kk-SaDAh412m1IfQ1E?purpose=inline",
  },
  {
    title: "Creative & Branding",
    description: "Brand identity, graphic design and digital creatives.",
    image:
      "https://images.openai.com/static-rsc-4/uv32AvWk9c1ODc0C7ctOB7SnUqoqOuhcahcxC9jGrC1VbOHm7KTWJGjzRw3DFzlSnB2aIQH7zcYe5RhlSeK62ocMSYtEGz_lAWU9x-5kQpDK34jMnpXoxgzaLCHjvlgQbgWSdouXGpc5i0BpS_ukWnJ4ZCigyd4JcwaKXmfc3pQ?purpose=inline",
  },
];
const performanceExpertise = [
  { icon: "🔍", title: "Google Ads" },
  { icon: "📣", title: "Facebook & Instagram Ads" },
  { icon: "🎯", title: "Lead Generation" },
  { icon: "👥", title: "Audience Targeting" },
  { icon: "⚙️", title: "Campaign Optimization" },
  { icon: "📊", title: "Conversion Tracking" },
  { icon: "🔁", title: "Remarketing" },
];
const industriesWeServe = [
  { name: "Finance", icon: "💳", tone: "industry-blue" },
  { name: "Education", icon: "🎓", tone: "industry-yellow" },
  { name: "Healthcare", icon: "🏥", tone: "industry-green" },
  { name: "Real Estate", icon: "🏢", tone: "industry-pink" },
  { name: "eCommerce", icon: "🛒", tone: "industry-lavender" },
  { name: "Startups & Enterprises", icon: "🚀", tone: "industry-lime" },
];
const whyChooseItems = [
  { number: "01", title: "Strategic Marketing", accent: "wc-blue" },
  { number: "02", title: "Creative Solutions", accent: "wc-purple" },
  { number: "03", title: "Data-Driven Approach", accent: "wc-pink" },
  { number: "04", title: "Modern Technology", accent: "wc-amber" },
  { number: "05", title: "Customer-Focused Solutions", accent: "wc-green" },
  { number: "06", title: "Complete Digital Support", accent: "wc-dark" },
];
const navLinks = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#about" },
  { label: "CEO", href: "#ceo" },
  { label: "Services", href: "#courses" },
  { label: "Performance Marketing", href: "#why-marketian" },
  { label: "Industries", href: "#industries" },
  { label: "Contact", href: "#contact" },
];
const milestoneConfetti = [
  ["6%", "18%", "#ff79ad", "-18deg"], ["11%", "47%", "#3f7bf2", "14deg"],
  ["8%", "81%", "#c2ef34", "-11deg"], ["16%", "91%", "#ffd75b", "21deg"],
  ["24%", "8%", "#b992f1", "-25deg"], ["27%", "39%", "#ff79ad", "12deg"],
  ["31%", "68%", "#3f7bf2", "-17deg"], ["37%", "17%", "#ffd75b", "15deg"],
  ["39%", "90%", "#ff79ad", "-12deg"], ["45%", "52%", "#c2ef34", "24deg"],
  ["49%", "7%", "#3f7bf2", "-20deg"], ["53%", "29%", "#b992f1", "13deg"],
  ["57%", "77%", "#ffd75b", "-14deg"], ["62%", "42%", "#ff79ad", "19deg"],
  ["67%", "94%", "#3f7bf2", "-22deg"], ["72%", "12%", "#c2ef34", "17deg"],
  ["76%", "59%", "#b992f1", "-10deg"], ["82%", "31%", "#ffd75b", "22deg"],
  ["87%", "73%", "#ff79ad", "-16deg"], ["92%", "24%", "#3f7bf2", "11deg"],
  ["95%", "88%", "#c2ef34", "-24deg"], ["20%", "57%", "#3f7bf2", "8deg"],
  ["34%", "83%", "#b992f1", "-19deg"], ["64%", "4%", "#ffd75b", "16deg"],
];

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="PANDAeCE home">
            <img className="brand-symbol" src="/pandaece-logo-whatsapp.jpeg" alt="" />
            <span className="brand-wordmark"><span>PANDA</span><span>eCe</span></span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a href={link.href} key={link.label}>{link.label}</a>
            ))}
          </nav>
          <a
            className="button button-dark header-cta"
            href="https://wa.me/918217794751?text=Hi%20PANDAeCE%2C%20I%27d%20like%20to%20get%20started%20with%20your%20digital%20marketing%20and%20technology%20services."
            target="_blank"
            rel="noreferrer"
          >
            Get Started <span aria-hidden="true">↗</span>
          </a>
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <span />
              <span />
              <span />
            </summary>
            <nav aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a href={link.href} key={link.label}>{link.label}</a>
              ))}
            </nav>
          </details>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid page-wrap">
            <div className="hero-copy">
              <h1>
                Driving Business Growth Through <span>Marketing, Technology &amp; Innovation.</span>
              </h1>
              <p className="hero-intro">
                We help businesses grow through performance marketing, digital solutions, creative strategies and innovative technology.
              </p>
              <div className="hero-actions">
                <a className="button button-lime" href="#courses">
                  Explore Our Services <span aria-hidden="true">→</span>
                </a>
                <a className="button button-outline" href="#contact">
                  Contact Us
                </a>
              </div>
            </div>

            <div className="hero-art" aria-label="An illustration of performance-driven digital marketing">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <span className="spark spark-one">✦</span>
              <span className="spark spark-two">✳</span>
              <span className="skill-chip chip-meta">📣 Performance Ads</span>
              <span className="skill-chip chip-ai">⚙️ Automation</span>
              <span className="skill-chip chip-shop">💻 Web Dev</span>
              <span className="skill-chip chip-whatsapp">🔗 CRM Solutions</span>
              <span className="skill-chip chip-google">🎨 Branding</span>
              <div className="rocket-card">
                <span className="rocket-glow" />
                <span className="rocket-emoji" aria-hidden="true">
                  🚀
                </span>
                <svg className="rocket-artwork" viewBox="0 0 400 400" role="img" aria-label="Colorful rocket launching with a bright flame">
                  <circle cx="72" cy="115" r="10" fill="#39a9a4" />
                  <circle cx="321" cy="96" r="8" fill="#ffd43b" />
                  <circle cx="326" cy="294" r="12" fill="#42aaa7" />
                  <circle cx="110" cy="70" r="17" fill="#ffd43b" />
                  <path d="m112 106 7 15 16 6-16 7-7 16-7-16-16-7 16-6zM318 202l8 17 18 7-18 8-8 18-8-18-18-8 18-7zM88 283l6 12 13 5-13 6-6 13-6-13-13-6 13-5z" fill="#ffad18" />
                  <g transform="rotate(42 200 200)">
                    <path d="M200 286c-13 25-22 46-20 76 7-14 13-20 20-24 7 4 13 10 20 24 2-30-7-51-20-76z" fill="#ffd43b" />
                    <path d="M200 290c-10 19-15 34-14 54 5-9 9-13 14-16 5 3 9 7 14 16 1-20-4-35-14-54z" fill="#ff8a16" />
                    <path d="M143 127c4-57 30-94 57-117 27 23 53 60 57 117v147H143z" fill="#ead1ad" stroke="#122b50" strokeWidth="7" strokeLinejoin="round" />
                    <path d="M200 10c22 20 42 50 52 91h-52z" fill="#f43f48" />
                    <path d="M200 101h52v173h-52z" fill="#3ca9a8" />
                    <path d="M143 220c-33 13-49 35-55 67 24-7 43-6 61 2z" fill="#f43f48" stroke="#122b50" strokeWidth="6" strokeLinejoin="round" />
                    <path d="M257 220c33 13 49 35 55 67-24-7-43-6-61 2z" fill="#f43f48" stroke="#122b50" strokeWidth="6" strokeLinejoin="round" />
                    <path d="M143 267h114v22H143z" fill="#244c7b" />
                    <circle cx="200" cy="160" r="38" fill="#244c7b" />
                    <circle cx="200" cy="160" r="27" fill="#20c8d0" stroke="#ffad18" strokeWidth="5" />
                    <circle cx="190" cy="150" r="8" fill="#a7f4ee" />
                    <path d="M176 67c5-14 12-26 20-36" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
                  </g>
                </svg>
                <div className="rocket-label">
                  <b>Marketing &amp; Technology</b>
                  <div className="fuel-track">
                    <span />
                  </div>
                  <small>GROWTH FOCUS <strong className="growth-percent">0%</strong></small>
                </div>
              </div>
              <div className="sticky-note">
                Marketing, Tech<br />&amp; Innovation <span>↗</span>
              </div>
            </div>
          </div>
        </section>

        <div className="skills-ribbons" role="region" aria-label="PANDAeCE marketing services">
          {[
            {
              className: "skills-ribbon-dark",
              skills: ["Performance Marketing", "SEO & Digital Marketing", "Website Development", "CRM Solutions", "Marketing Automation", "Creative & Branding"],
            },
            {
              className: "skills-ribbon-lime",
              skills: ["Strategic Marketing", "Creative Solutions", "Data-Driven Approach", "Modern Technology", "Finance & eCommerce", "Healthcare & Real Estate", "Startups & Enterprises"],
            },
          ].map(({ className, skills }) => (
            <div className={`skills-ribbon ${className}`} key={className}>
              <div className="skills-ribbon-track" aria-hidden="true">
                {[0, 1].map((copy) => (
                  <div className="skills-ribbon-group" key={copy}>
                    {skills.map((skill) => (
                      <span key={skill}>{skill}<i>✦</i></span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <section className="stats-section" id="about">
          <div className="page-wrap">
            <div className="section-heading centered">
              <Eyebrow>About Us</Eyebrow>
              <h2>
                Who We <span className="highlight">Are</span>
              </h2>
              <p className="about-lead">
                PANDAeCE is a digital marketing and technology company helping businesses strengthen their online presence and achieve business growth.
              </p>
              <p className="about-description">
                We combine creativity, marketing strategies and technology to deliver effective solutions for businesses across different industries.
              </p>
            </div>
          </div>
        </section>

        <section className="ceo-section" id="ceo" aria-labelledby="ceo-heading">
          <div className="page-wrap ceo-showcase">
            <div className="ceo-card-slot">
              <CeoCard />
            </div>

            <div className="ceo-leadership">
              <Eyebrow>Meet Our Founder &amp; CEO</Eyebrow>
              <h2>
                Leading With <span className="highlight">Vision &amp; Purpose</span>
              </h2>
              <p className="ceo-lead">
                Building a digital marketing and technology company focused on helping businesses discover new opportunities and achieve meaningful growth.
              </p>

              <div className="ceo-pillars">
                <article className="ceo-pillar">
                  <span className="ceo-pillar-icon pillar-blue" aria-hidden="true">🎯</span>
                  <div>
                    <h3>Strategic Growth</h3>
                    <p>Connecting businesses with the right audience through focused digital strategies.</p>
                  </div>
                </article>
                <article className="ceo-pillar">
                  <span className="ceo-pillar-icon pillar-lime" aria-hidden="true">⚡</span>
                  <div>
                    <h3>Innovation &amp; Technology</h3>
                    <p>Pairing creative thinking with modern marketing tools and automation.</p>
                  </div>
                </article>
                <article className="ceo-pillar">
                  <span className="ceo-pillar-icon pillar-pink" aria-hidden="true">🤝</span>
                  <div>
                    <h3>Strong Partnerships</h3>
                    <p>Working alongside clients to create lasting, measurable business impact.</p>
                  </div>
                </article>
              </div>

              <div className="ceo-actions">
                <a
                  className="button button-dark"
                  href="https://wa.me/918217794751?text=Hi%20PANDAeCE%2C%20I%27d%20like%20to%20connect%20and%20discuss%20growth%20opportunities%20for%20my%20business."
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect With Us <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="courses-section solutions-section performance-section" id="courses">
          <div className="page-wrap">
            <div className="performance-heading">
              <div className="business-needs-intro">
                <Eyebrow>Our Services</Eyebrow>
                <h2>Complete Digital Solutions for Your Business</h2>
              </div>
              <a className="performance-explore" href="#performance-service-cards">Explore Our Services <span aria-hidden="true">→</span></a>
            </div>
            <ServiceCarousel>
              {performanceServices.map((service, index) => (
                <article className="performance-card" key={service.title}>
                  <div className="performance-card-art has-image">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 760px) 84vw, 460px"
                      unoptimized
                    />
                    <div className="performance-card-shade" aria-hidden="true" />
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <i aria-hidden="true">↗</i>
                  </div>
                  <div className="performance-card-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a className="performance-service-link" href="#contact">Explore Service <span aria-hidden="true">→</span></a>
                  </div>
                </article>
              ))}
            </ServiceCarousel>
          </div>
        </section>
        <section className="growth-quiz-section pm-expertise-section" id="why-marketian" aria-labelledby="pm-expertise-heading">
          <div className="page-wrap pm-expertise-layout">
            <div className="pm-expertise-intro">
              <span className="growth-quiz-eyebrow">Performance Marketing</span>
              <h2 id="pm-expertise-heading">Marketing That Drives Measurable Growth</h2>
              <p>
                We help businesses connect with the right audience, generate quality leads and improve their advertising performance through strategic digital campaigns.
              </p>
              <div className="pm-expertise-image">
                <Image
                  src="https://images.openai.com/static-rsc-4/V-WEUEkPnUFnYWwI68vx1qxLRa3tvqxh_g5BUOAT7vcGkQcERsuuuDnz2eBudP_3Oh0N9iWZSSWjNR5uVmL5jqm79b6qNagsS23Yel7fJkjfX8LL-9SM9LJ5nqEVVH3CgSNGfJh_dpFotksJPyq_xLCHBJQIveYcogx-jIXO-8M?purpose=inline"
                  alt="Performance marketing campaigns and analytics dashboard"
                  fill
                  sizes="(max-width: 900px) 100vw, 560px"
                  unoptimized
                />
              </div>
            </div>

            <div className="community-phone pm-phone" aria-label="Our Expertise in Performance Marketing">
              <div className="community-phone-header">
                <span className="community-phone-avatar">
                  <img src="/pandaece-logo-whatsapp.jpeg" alt="PANDAeCE" />
                </span>
                <div><b>PANDAeCE</b><small>Performance Marketing · Our Expertise</small></div>
                <span className="community-phone-menu">•••</span>
              </div>
              <div className="community-phone-content">
                <span className="community-phone-date">OUR EXPERTISE</span>
                {performanceExpertise.map((item) => (
                  <div className="community-update" key={item.title}>
                    <span aria-hidden="true">{item.icon}</span>
                    <div><b>{item.title}</b></div>
                    <i className="pm-phone-check" aria-hidden="true">✓</i>
                  </div>
                ))}
              </div>
              <div className="community-phone-footer">Measurable Growth <span>●</span> PANDAeCE</div>
            </div>
          </div>
        </section>

        <section className="industries-section" id="industries" aria-labelledby="industries-heading">
          <div className="page-wrap">
            <div className="section-heading centered industries-heading">
              <Eyebrow>Industries We Serve</Eyebrow>
              <h2 id="industries-heading">
                Supporting Businesses <span className="highlight">Across Industries</span>
              </h2>
            </div>
            <div className="industries-grid">
              {industriesWeServe.map((industry) => (
                <article className={`industry-card ${industry.tone}`} key={industry.name}>
                  <span className="industry-icon" aria-hidden="true">{industry.icon}</span>
                  <h3>{industry.name}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="steps-section why-choose-section" id="why-choose" aria-labelledby="why-choose-heading">
          <div className="milestone-confetti" aria-hidden="true">
            {milestoneConfetti.map(([top, left, color], index) => (
              <i key={index} style={{ top, left, backgroundColor: color, animationDelay: `${-(index * 0.43)}s`, animationDuration: `${7 + (index % 6)}s` }} />
            ))}
          </div>
          <div className="page-wrap why-choose-content">
            <div className="section-heading centered">
              <Eyebrow>Why Choose PANDAeCE?</Eyebrow>
              <h2 id="why-choose-heading">
                Your Partner in <span className="highlight">Digital Growth</span>
              </h2>
            </div>
            <div className="why-choose-grid">
              {whyChooseItems.map((item) => (
                <article className="why-choose-card" key={item.number}>
                  <span className={`why-choose-number ${item.accent}`}>{item.number}</span>
                  <h3>{item.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <MarketingComparison />

        <section className="contact-section" id="contact" aria-labelledby="contact-heading">
          <div className="page-wrap contact-layout">
            <div className="contact-intro">
              <Eyebrow>Contact Us</Eyebrow>
              <h2 id="contact-heading">
                Let&apos;s Grow <span className="highlight-lime">Together.</span>
              </h2>
              <p>
                Have a business goal? Let&apos;s connect and explore the right digital solutions for your business.
              </p>
              <div className="contact-quick-links">
                <a
                  className="button button-whatsapp"
                  href="https://wa.me/918217794751?text=Hi%20PANDAeCE%2C%20I%20have%20a%20business%20goal%20and%20would%20like%20to%20explore%20your%20digital%20solutions."
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="button button-outline contact-book-btn"
                  href="https://wa.me/918217794751?text=Hi%20PANDAeCE%2C%20I%27d%20like%20to%20schedule%20a%20call%20with%20your%20team."
                  target="_blank"
                  rel="noreferrer"
                >
                  Schedule a Call <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="contact-form-card contact-details-card">
              <h3>PandaeCe Private Limited</h3>
              <ul className="contact-details-list">
                <li>
                  <span className="contact-detail-icon" aria-hidden="true">📍</span>
                  <div>
                    <small>Address</small>
                    <p>#292, 4th Floor, 7th Main Road, Vyalikaval HBCS Layout, Nagavara, Bengaluru, Karnataka 560045, India</p>
                  </div>
                </li>
                <li>
                  <span className="contact-detail-icon" aria-hidden="true">📞</span>
                  <div>
                    <small>Phone</small>
                    <a href="tel:+918217794751">+91 82177 94751</a>
                  </div>
                </li>
                <li>
                  <span className="contact-detail-icon" aria-hidden="true">✉️</span>
                  <div>
                    <small>Email</small>
                    <a href="mailto:info@pandaece.com">info@pandaece.com</a>
                  </div>
                </li>
                <li>
                  <span className="contact-detail-icon" aria-hidden="true">🌐</span>
                  <div>
                    <small>Website</small>
                    <a href="https://pandaece.com/" target="_blank" rel="noreferrer">pandaece.com</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-wrap footer-inner">
          <a className="brand" href="#top" aria-label="PANDAeCE home">
            <img className="brand-symbol" src="/pandaece-logo-whatsapp.jpeg" alt="" />
            <span className="brand-wordmark"><span>PANDA</span><span>eCe</span></span>
          </a>
          <p>Driving business growth through marketing, technology and innovation.</p>
          <span>© PANDAeCE.</span>
        </div>
      </footer>
      <ActivityToast />
      <CursorTrail />
    </>
  );
}
