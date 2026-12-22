import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ABOUT_FACTS,
  HOW_WE_WORK,
  ABOUT_MILESTONES,
  ABOUT_PRINCIPLES,
  TEAM_MEMBERS,
  FAQ_CATEGORIES,
} from '../data/siteData.js';
import { ArrowLeftIcon, ArrowRightIcon, PlusIcon } from '../components/Icons.jsx';
import { RevealLiquidCanvas } from '../components/OceanShaderCanvas.jsx';

const RULER_START_YEAR = 2011;
const RULER_END_YEAR = 2026;
const RULER_YEARS = Array.from(
  { length: RULER_END_YEAR - RULER_START_YEAR + 1 },
  (_, i) => RULER_START_YEAR + i
);
const MILESTONE_BY_YEAR = new Map(
  ABOUT_MILESTONES.map((m, idx) => [Number(m.year), idx])
);

const AB_STATEMENT =
  'Covalis brings together research and development, manufacturing and commercialisation. We work with partners across these stages to turn pharmaceutical possibilities into medicines people can access.';
const AB_WORDS = AB_STATEMENT.split(' ');
const AB_CHAR_TOTAL = AB_WORDS.reduce((sum, w) => sum + w.length, 0);

export default function AboutPage({ onNavigate, showToast }) {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const heroMediaRef = useRef(null);
  const heroOv2Ref = useRef(null);
  const charRefs = useRef([]);
  const storyRef = useRef(null);
  const rulerFillRef = useRef(null);
  const rulerWrapRef = useRef(null);

  const [openHowIdx, setOpenHowIdx] = useState(0);
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(0);
  const [displayYear, setDisplayYear] = useState(RULER_START_YEAR);
  const [activeTeamIdx, setActiveTeamIdx] = useState(null);
  const [activeFaqCat, setActiveFaqCat] = useState('ABOUT');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Hero animations (line entrance, mouse parallax, scroll blur + reading reveal),
  // Story pinned odometer timeline, CEO quote parallax, & Principles hairline reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero masked title entrance + subtle upward scroll drift
      gsap.from('.ab-line-inner', {
        yPercent: 105,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.fromTo(
        '.ab-h1',
        { y: 0, opacity: 1 },
        {
          y: -56,
          opacity: 0.18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ab-first',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // 2. Hero scroll-scrubbed blur/zoom + WHO WE ARE upward rise & letter-by-letter white reveal
      if (heroRef.current) {
        ScrollTrigger.create({
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (heroMediaRef.current) {
              const sc = 1 + p * 0.14;
              const blur = Math.round(p * 18 * 10) / 10;
              heroMediaRef.current.style.transform = `scale(${sc})`;
              heroMediaRef.current.style.filter = `blur(${blur}px)`;
            }
            if (heroOv2Ref.current) {
              heroOv2Ref.current.style.opacity = String(Math.min(0.65, p * 0.72));
            }
          },
        });
      }

      gsap.fromTo(
        '.ab-about-copy',
        { y: 52, opacity: 0.35 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ab-about-copy',
            start: 'top 92%',
            end: 'top 42%',
            scrub: true,
          },
        }
      );

      ScrollTrigger.create({
        trigger: '.ab-say',
        start: 'top 84%',
        end: 'center 42%',
        scrub: true,
        onUpdate: (self) => {
          const reveal = self.progress;
          charRefs.current.forEach((el, idx) => {
            if (!el) return;
            const charStart = (idx / AB_CHAR_TOTAL) * 0.85;
            const cp = Math.min(1, Math.max(0, (reveal - charStart) / 0.15));
            const alpha = (0.3 + cp * 0.7).toFixed(3);
            el.style.color = `rgba(255, 255, 255, ${alpha})`;
          });
        },
      });

      // 3. Pinned Story Timeline on desktop — continuous scrub syncs blue ruler, odometer year, & left text
      if (storyRef.current) {
        ScrollTrigger.create({
          trigger: storyRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            if (window.innerWidth <= 991) return;
            const p = Math.min(1, Math.max(0, self.progress));
            if (rulerFillRef.current) {
              rulerFillRef.current.style.transform = `scaleX(${p})`;
            }
            const yr = Math.min(
              RULER_END_YEAR,
              Math.max(
                RULER_START_YEAR,
                Math.round(RULER_START_YEAR + p * (RULER_END_YEAR - RULER_START_YEAR))
              )
            );
            setDisplayYear((prev) => (prev === yr ? prev : yr));

            let mIdx = 0;
            for (let i = 0; i < ABOUT_MILESTONES.length; i += 1) {
              if (Number(ABOUT_MILESTONES[i].year) <= yr) {
                mIdx = i;
              }
            }
            setActiveMilestoneIdx((prev) => (prev === mIdx ? prev : mIdx));
          },
        });
      }

      // 4. CEO portrait subtle scroll parallax
      gsap.fromTo(
        '.ab-quote-photo img',
        { yPercent: -4, scale: 1.08 },
        {
          yPercent: 4,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ab-quote',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // 5. Principles hairline & row stagger
      ScrollTrigger.batch('.ab-pv', {
        start: 'top 88%',
        once: true,
        onEnter: (batch) =>
          gsap.from(batch, {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }),
      });

      // 6. Team grid batch reveal
      ScrollTrigger.batch('.ab-member', {
        start: 'top 88%',
        once: true,
        onEnter: (batch) =>
          gsap.from(batch, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }),
      });
    }, pageRef);

    // Fine-pointer cursor parallax on hero media
    const heroEl = heroRef.current;
    const mediaEl = heroMediaRef.current;
    let cleanupPointer = () => {};
    if (heroEl && mediaEl && window.matchMedia('(pointer: fine)').matches) {
      const qx = gsap.quickTo(mediaEl, 'x', { duration: 0.7, ease: 'power3.out' });
      const qy = gsap.quickTo(mediaEl, 'y', { duration: 0.7, ease: 'power3.out' });
      const qr = gsap.quickTo(mediaEl, 'rotation', { duration: 0.8, ease: 'power3.out' });
      const onMove = (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        qx(-nx * 16);
        qy(-ny * 12);
        qr(nx * 0.65);
      };
      heroEl.addEventListener('pointermove', onMove, { passive: true });
      cleanupPointer = () => heroEl.removeEventListener('pointermove', onMove);
    }

    return () => {
      cleanupPointer();
      ctx.revert();
    };
  }, []);

  // FAQ stagger on category switch
  useEffect(() => {
    const tween = gsap.fromTo(
      '.faq-item',
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, stagger: 0.045, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
    return () => tween.kill();
  }, [activeFaqCat]);

  // Keep active ruler dot centered inside horizontal mobile ruler on milestone switch
  useEffect(() => {
    if (window.innerWidth > 991 || !rulerWrapRef.current) return;
    const activeDot = rulerWrapRef.current.querySelector('.ab-ruler-dot.is-active');
    if (activeDot) {
      activeDot.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }
  }, [activeMilestoneIdx]);

  // Bio modal keyboard navigation (Escape, Left, Right)
  useEffect(() => {
    if (activeTeamIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActiveTeamIdx(null);
      } else if (e.key === 'ArrowRight') {
        setActiveTeamIdx((i) => (i + 1) % TEAM_MEMBERS.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveTeamIdx((i) => (i - 1 + TEAM_MEMBERS.length) % TEAM_MEMBERS.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTeamIdx]);

  const selectMilestone = (idx) => {
    const clamped = Math.max(0, Math.min(ABOUT_MILESTONES.length - 1, idx));
    const yearNum = Number(ABOUT_MILESTONES[clamped].year);
    const ratio =
      (yearNum - RULER_START_YEAR) / Math.max(1, RULER_END_YEAR - RULER_START_YEAR);

    if (window.innerWidth > 991 && storyRef.current) {
      const top =
        storyRef.current.getBoundingClientRect().top + window.scrollY;
      const travel = Math.max(1, storyRef.current.offsetHeight - window.innerHeight);
      window.scrollTo({ top: top + travel * ratio, behavior: 'smooth' });
      return;
    }

    setActiveMilestoneIdx(clamped);
    setDisplayYear(yearNum);
    if (rulerFillRef.current) {
      rulerFillRef.current.style.transform = `scaleX(${ratio})`;
    }
  };

  const activeMilestone = ABOUT_MILESTONES[activeMilestoneIdx];
  const yearDigits = String(displayYear).split('');
  const activeRulerRatio =
    (displayYear - RULER_START_YEAR) / Math.max(1, RULER_END_YEAR - RULER_START_YEAR);
  const activeMember = activeTeamIdx !== null ? TEAM_MEMBERS[activeTeamIdx] : null;

  return (
    <div ref={pageRef}>
      {/* SECTION 1: ABOUT HERO WITH LIQUID CANVAS, READING REVEAL & 4 STATS */}
      <section id="hero" ref={heroRef} className="ab-hero" aria-label="About Covalis">
        <div className="ab-bg">
          <div ref={heroMediaRef} className="ab-media">
            <RevealLiquidCanvas />
          </div>
          <div className="ab-ov" />
          <div ref={heroOv2Ref} className="ab-ov2" />
        </div>

        <div className="ab-first">
          <h1 className="ab-h1">
            <span className="ab-line">
              <span className="ab-line-inner">Where expertise</span>
            </span>
            <span className="ab-line">
              <span className="ab-line-inner">becomes medicine</span>
            </span>
          </h1>
        </div>

        <div className="ab-about">
          <div className="ab-about-copy">
            <p className="kicker kicker-light">WHO WE ARE</p>
            <p className="ab-say">
              {(() => {
                let charIndex = 0;
                return AB_WORDS.map((word, wIdx) => (
                  <React.Fragment key={wIdx}>
                    <span className="ab-word">
                      {word.split('').map((ch, cIdx) => {
                        const idx = charIndex++;
                        return (
                          <span
                            key={`${wIdx}-${cIdx}`}
                            ref={(el) => {
                              charRefs.current[idx] = el;
                            }}
                            className="ab-char"
                            style={{ color: 'rgba(255, 255, 255, 0.3)' }}
                          >
                            {ch}
                          </span>
                        );
                      })}
                    </span>
                    {wIdx < AB_WORDS.length - 1 ? ' ' : ''}
                  </React.Fragment>
                ));
              })()}
            </p>
          </div>

          <div className="ab-facts">
            {ABOUT_FACTS.map((f) => (
              <div key={f.label} className="ab-fact">
                <span className="ab-fact-num tabular">{f.value}</span>
                <span className="ab-fact-label mono">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: HOW WE WORK (SPLIT ACCORDION) */}
      <section id="how" className="ab-hw" aria-label="How we work">
        <div className="ab-hw-grid">
          <div className="ab-hw-left">
            <div>
              <p className="kicker">HOW WE WORK</p>
              <h2 className="ab-hw-h2">From development to everyday access</h2>
            </div>

            <button
              type="button"
              className="btn-cobalt"
              onClick={() => onNavigate('/#partners')}
            >
              <span>Explore our partnerships</span>
              <ArrowRightIcon size={16} />
            </button>
          </div>

          <div className="faq-list">
            {HOW_WE_WORK.map((item, idx) => {
              const isOpen = openHowIdx === idx;
              return (
                <div key={item.id} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-q-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenHowIdx(isOpen ? -1 : idx)}
                  >
                    <span>{item.title}</span>
                    <PlusIcon className="rx-plus" />
                  </button>

                  <div className="faq-ans-wrap">
                    <div className="faq-ans-inner">
                      <p className="faq-ans">{item.body}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR STORY (PINNED TIMELINE + ROLLING 4-DIGIT ODOMETER) */}
      <section id="story" ref={storyRef} className="ab-time" aria-label="Our story">
        <div className="ab-time-stick">
          <div className="ab-time-head">
            <div>
              <p className="kicker">OUR STORY</p>
              <h2 className="ab-time-h2">
                Fifteen years of
                <br />
                quality medicine
              </h2>
            </div>

            <div className="ab-time-nav">
              <span className="slide-counter tabular">
                {String(activeMilestoneIdx + 1).padStart(2, '0')} /{' '}
                {String(ABOUT_MILESTONES.length).padStart(2, '0')}
              </span>
              <div className="icon-square-group">
                <button
                  type="button"
                  className="btn-square"
                  aria-label="Previous milestone"
                  onClick={() => selectMilestone(activeMilestoneIdx - 1)}
                >
                  <ArrowLeftIcon size={15} />
                </button>
                <button
                  type="button"
                  className="btn-square"
                  aria-label="Next milestone"
                  onClick={() => selectMilestone(activeMilestoneIdx + 1)}
                >
                  <ArrowRightIcon size={15} />
                </button>
              </div>
            </div>
          </div>

          <div ref={rulerWrapRef} className="ab-ruler-wrap">
            <div className="ab-ruler-track">
              <div
                ref={rulerFillRef}
                className="ab-ruler-fill"
                style={{ transform: `scaleX(${activeRulerRatio})` }}
              />
            </div>

            <div className="ab-ruler-ticks">
              {RULER_YEARS.map((yr) => {
                const mIdx = MILESTONE_BY_YEAR.get(yr);
                const isMilestone = mIdx !== undefined;
                const isPassed = yr <= displayYear;
                const isCurrent = yr === Number(activeMilestone.year);

                return isMilestone ? (
                  <button
                    key={yr}
                    type="button"
                    className={`ab-ruler-dot ${isPassed ? 'is-passed' : ''} ${isCurrent ? 'is-active' : ''}`}
                    onClick={() => selectMilestone(mIdx)}
                  >
                    <span className="ab-dot-pip" />
                    <span className="mono tabular ab-dot-year">{yr}</span>
                  </button>
                ) : (
                  <span
                    key={yr}
                    aria-hidden="true"
                    className={`ab-ruler-tick ${isPassed ? 'is-passed' : ''}`}
                  />
                );
              })}
            </div>
          </div>

          <div className="ab-time-stage">
            <div key={activeMilestone.year} className="ab-ev">
              <h3 className="ab-ev-title">{activeMilestone.title}</h3>
              <p className="ab-ev-copy">{activeMilestone.copy}</p>
            </div>

            <div className="ab-odo" aria-label={String(displayYear)}>
              {yearDigits.map((digit, pos) => (
                <div key={pos} className="ab-d-col">
                  <div
                    className="ab-d-stack"
                    style={{ transform: `translateY(-${Number(digit) * 10}%)` }}
                  >
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                      <span key={n} className="ab-d tabular">
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: A WORD FROM OUR CEO (#001d7c) */}
      <section id="quote" className="ab-quote" aria-label="A word from our CEO">
        <div className="ab-quote-grid">
          <div className="ab-quote-photo">
            <img
              src="/images/hero-portrait.jpg"
              alt="Dr. Elena Vance, Founder and CEO of Covalis Pharmaceuticals"
              loading="lazy"
            />
          </div>

          <div className="ab-quote-body">
            <p className="kicker kicker-light">A WORD FROM OUR CEO</p>
            <blockquote className="ab-blockquote">
              &ldquo;Bringing medicine closer takes connected expertise and a shared purpose.&rdquo;
            </blockquote>
            <div className="ab-quote-attr">
              <strong>Dr. Elena Vance</strong>
              <span className="mono">FOUNDER &amp; CEO</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHAT GUIDES US (9 PRINCIPLES, #001d7c) */}
      <section id="principles" className="ab-princ" aria-label="What guides us">
        <div className="ab-princ-top">
          <p className="kicker kicker-light">WHAT GUIDES US</p>
          <p className="ab-princ-intro">
            Our operating principles unite clinical precision, partner transparency, and velocity
            from laboratory dossier to pharmacy shelf.
          </p>
        </div>

        <div className="ab-pv-list">
          {ABOUT_PRINCIPLES.map((p) => (
            <div key={p.title} className="ab-pv">
              <h3 className="ab-pv-title">{p.title}</h3>
              <p className="ab-pv-copy">{p.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: OUR PEOPLE (TEAM GRID + BIO MODAL) */}
      <section id="people" className="ab-team" aria-label="Our people">
        <div className="ab-team-head">
          <p className="kicker">OUR PEOPLE</p>
          <h2 className="section-h2">Meet the people behind Covalis</h2>
        </div>

        <div className="ab-team-grid">
          {TEAM_MEMBERS.map((member, idx) => (
            <article key={member.id} className="ab-member">
              <div className="ab-member-card">
                <button
                  type="button"
                  className="ab-member-portrait"
                  aria-label={`About ${member.name}`}
                  onClick={() => setActiveTeamIdx(idx)}
                >
                  <span className="ab-member-initials tabular">{member.initials}</span>
                  <span className="ab-member-hub mono">{member.office}</span>
                </button>
                <button
                  type="button"
                  className="ab-member-plus"
                  aria-label={`Open bio for ${member.name}`}
                  onClick={() => setActiveTeamIdx(idx)}
                >
                  <PlusIcon size={15} />
                </button>
              </div>

              <h3 className="ab-member-name">{member.name}</h3>
              <p className="ab-member-role mono">{member.role}</p>
              <button
                type="button"
                className="ab-member-li mono"
                onClick={() => showToast(`LINKEDIN PROFILE: ${member.linkedin.toUpperCase()}`)}
              >
                LinkedIn ↗
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 7: FAQS (ABOUT TAB DEFAULT) */}
      <section id="faq" className="faq" aria-label="FAQs">
        <div className="faq-grid">
          <div>
            <h2 className="section-h2">FAQs</h2>
            <p className="faq-sub">
              Find answers about Covalis, our approach and the medicines we bring to market.
            </p>
          </div>

          <div>
            <div className="faq-tabs" role="tablist" aria-label="FAQ categories">
              {Object.keys(FAQ_CATEGORIES).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeFaqCat === cat}
                  className={`faq-tab ${activeFaqCat === cat ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveFaqCat(cat);
                    setOpenFaqIdx(0);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="faq-list">
              {FAQ_CATEGORIES[activeFaqCat].map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-q-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <PlusIcon className="rx-plus" />
                    </button>

                    <div className="faq-ans-wrap">
                      <div className="faq-ans-inner">
                        <p className="faq-ans">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FIND US IN BOSTON */}
      <section id="find-us" className="c-map" aria-label="Find us">
        <h2 className="section-h2 c-map-h2">Find us in Boston</h2>

        <div className="c-map-grid">
          <div className="c-map-box" role="region" aria-label="Covalis Boston Headquarters Map">
            <svg className="c-map-svg" viewBox="0 0 900 460" fill="none" aria-hidden="true">
              <rect width="900" height="460" fill="#e5eef9" />
              {/* Boston street grid & Charles River / Harbor architectural geometry */}
              <path
                d="M0 110 C190 95, 310 140, 480 120 C650 100, 760 40, 900 65 L900 0 L0 0 Z"
                fill="#cfe0f6"
              />
              <g stroke="#b7cde9" strokeWidth="1.5">
                <line x1="0" y1="185" x2="900" y2="160" />
                <line x1="0" y1="255" x2="900" y2="235" />
                <line x1="0" y1="325" x2="900" y2="305" />
                <line x1="0" y1="395" x2="900" y2="380" />
                <line x1="140" y1="90" x2="170" y2="460" />
                <line x1="290" y1="100" x2="310" y2="460" />
                <line x1="450" y1="80" x2="465" y2="460" />
                <line x1="610" y1="70" x2="630" y2="460" />
                <line x1="770" y1="50" x2="795" y2="460" />
              </g>
              <path
                d="M140 285 L455 245 L625 240 L785 205"
                stroke="#0b5cff"
                strokeOpacity="0.35"
                strokeWidth="3"
              />
              <text x="175" y="148" fill="#0b2a8f" fillOpacity="0.45" fontFamily="Fragment Mono" fontSize="11">
                BEACON ST
              </text>
              <text x="530" y="228" fill="#0b2a8f" fillOpacity="0.45" fontFamily="Fragment Mono" fontSize="11">
                TREMONT ST
              </text>
            </svg>

            <div className="c-pin" aria-label="Covalis Headquarters Pin">
              <span className="c-pin-pulse" />
              <span className="c-pin-badge mono">COVALIS HQ</span>
            </div>
          </div>

          <div id="careers" className="c-map-info">
            <div>
              <p className="kicker">FIND US</p>
              <p className="c-map-address">
                One Beacon Street, Suite 1400
                <br />
                Boston, MA 02108, USA
              </p>
              <p className="c-map-meta mono">
                MON–FRI · 08:30–17:30 EST · +1 (800) 555-0194
              </p>
            </div>

            <a
              href="https://maps.google.com/?q=One+Beacon+Street+Boston+MA+02108"
              target="_blank"
              rel="noreferrer"
              className="btn-cobalt"
            >
              <span>Get directions</span>
              <ArrowRightIcon size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* TEAM BIO MODAL */}
      {activeMember && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeMember.name} biography`}
          onClick={() => setActiveTeamIdx(null)}
        >
          <div className="modal-card tm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="mono tabular tm-counter">
                {String(activeTeamIdx + 1).padStart(2, '0')} /{' '}
                {String(TEAM_MEMBERS.length).padStart(2, '0')}
              </span>

              <div className="icon-square-group">
                <button
                  type="button"
                  className="btn-square"
                  aria-label="Previous team member"
                  onClick={() =>
                    setActiveTeamIdx(
                      (i) => (i - 1 + TEAM_MEMBERS.length) % TEAM_MEMBERS.length
                    )
                  }
                >
                  <ArrowLeftIcon size={15} />
                </button>
                <button
                  type="button"
                  className="btn-square"
                  aria-label="Next team member"
                  onClick={() =>
                    setActiveTeamIdx((i) => (i + 1) % TEAM_MEMBERS.length)
                  }
                >
                  <ArrowRightIcon size={15} />
                </button>
                <button
                  type="button"
                  className="btn-square"
                  aria-label="Close biography modal"
                  onClick={() => setActiveTeamIdx(null)}
                >
                  <span style={{ transform: 'rotate(45deg)', display: 'inline-flex' }}>
                    <PlusIcon size={16} />
                  </span>
                </button>
              </div>
            </div>

            <div className="tm-body">
              <div className="tm-avatar">
                <span className="tabular">{activeMember.initials}</span>
              </div>

              <div className="tm-info">
                <p className="mono tm-role">{activeMember.role}</p>
                <h3 className="modal-title">{activeMember.name}</h3>
                <p className="tm-bio">{activeMember.bio}</p>

                <div className="tm-meta">
                  <div>
                    <small className="mono">DEPARTMENT</small>
                    <span>{activeMember.team}</span>
                  </div>
                  <div>
                    <small className="mono">OFFICE</small>
                    <span>{activeMember.office}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-cobalt"
                  onClick={() =>
                    showToast(`LINKEDIN PROFILE: ${activeMember.linkedin.toUpperCase()}`)
                  }
                >
                  <span>Connect on LinkedIn</span>
                  <ArrowRightIcon size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
