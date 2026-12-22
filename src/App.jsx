import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import {
  RECALL_NOTICE,
  NAV_LINKS,
  CONSUMER_PRODUCTS,
  GLANCE_METRICS,
  RX_MEDICINES,
  DOSAGE_FORMS,
  PARTNER_TILES,
  NEWS_ITEMS,
  FAQ_CATEGORIES,
} from './data/siteData.js';
import {
  CovalisWordmark,
  GiantRevealWordmark,
  ArrowRightIcon,
  ArrowLeftIcon,
  PlusIcon,
  GridDotsIcon,
  PartnerMark,
} from './components/Icons.jsx';
import {
  OceanShaderCanvas,
  PortfolioWaveCap,
  RevealLiquidCanvas,
} from './components/OceanShaderCanvas.jsx';
import { DosageFormsCanvas } from './components/DosageFormsCanvas.jsx';
import PortfolioPage from './pages/PortfolioPage.jsx';
import AboutPage from './pages/AboutPage.jsx';

const normalizeRoute = (pathname) => {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/portfolio' || clean === '/about') return clean;
  return '/';
};

const STATEMENT_LINES = [
  ['We', 'unite', 'formulation', 'science,'],
  ['precision', 'manufacturing', 'and', 'trusted', 'delivery'],
  ['to', 'expand', 'access', 'to', 'essential', 'therapies.'],
];
const STATEMENT_WORD_COUNT = STATEMENT_LINES.reduce((acc, line) => acc + line.length, 0);

export default function App() {
  const [route, setRoute] = useState(() => normalizeRoute(window.location.pathname));
  const [isScrolled, setIsScrolled] = useState(false);
  const [headerLight, setHeaderLight] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalMode, setModalMode] = useState(null); // 'contact' | 'recall' | null
  const [enquiryType, setEnquiryType] = useState('Retail & Grocery Partnership');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  const [activeProductIdx, setActiveProductIdx] = useState(0);
  const [productProgress, setProductProgress] = useState(0.28);
  const [newsProgress, setNewsProgress] = useState(0.35);

  const [openRxId, setOpenRxId] = useState(null);
  const [activeFormIdx, setActiveFormIdx] = useState(0);
  const [activeFaqCat, setActiveFaqCat] = useState('ABOUT');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [enquirySent, setEnquirySent] = useState(false);

  const pageRef = useRef(null);
  const flowRef = useRef(null);
  const flowProgressRef = useRef(0);
  const formsProgressRef = useRef(0);
  const heroStageRef = useRef(null);
  const ringWrapRef = useRef(null);
  const ringGroupRef = useRef(null);
  const ringArcOuterRef = useRef(null);
  const ringArcInnerRef = useRef(null);
  const ringDotRefs = useRef([]);
  const ringNodeRefs = useRef([]);
  const ringWordRefs = useRef([]);
  const rangeRef = useRef(null);
  const rangeHeadRef = useRef(null);
  const formsRef = useRef(null);
  const dialTickRefs = useRef([]);
  const productTrackRef = useRef(null);
  const newsTrackRef = useRef(null);
  const lenisRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return;
    const id = setTimeout(() => setToastMsg(''), 2400);
    return () => clearTimeout(id);
  }, [toastMsg]);

  const copyValue = (val) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(val).catch(() => {});
    }
    showToast(`COPIED: ${val}`);
  };

  const openContact = (defaultType = 'Retail & Grocery Partnership') => {
    setDrawerOpen(false);
    setEnquirySent(false);
    setEnquiryType(defaultType);
    setModalMode('contact');
  };

  const scrollToSection = (selector) => {
    setDrawerOpen(false);
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateTo = (href) => {
    setDrawerOpen(false);
    if (href.startsWith('#')) {
      if (route !== '/') {
        window.history.pushState({}, '', `/${href}`);
        setRoute('/');
        setTimeout(() => scrollToSection(href), 120);
      } else {
        scrollToSection(href);
      }
      return;
    }

    const [rawPath, hash] = href.split('#');
    const targetRoute = normalizeRoute(rawPath);
    const nextUrl = hash ? `${targetRoute === '/' ? '' : targetRoute}#${hash}` || `/#${hash}` : targetRoute;

    if (targetRoute !== route) {
      window.history.pushState({}, '', nextUrl);
      setRoute(targetRoute);
      if (hash) {
        setTimeout(() => scrollToSection(`#${hash}`), 120);
      } else {
        window.scrollTo(0, 0);
      }
    } else if (hash) {
      scrollToSection(`#${hash}`);
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route === '/portfolio') {
      document.title = 'Portfolio — Covalis Pharmaceuticals';
    } else if (route === '/about') {
      document.title = 'About — Covalis Pharmaceuticals';
    } else {
      document.title = 'Covalis Pharmaceuticals — Precision Care, Delivered Daily';
    }
  }, [route]);

  // Lenis + GSAP ScrollTrigger choreography across all sections (zero scroll setState on #flow)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tickerTick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerTick);
    gsap.ticker.lagSmoothing(0);

    const applyFlowProgress = (p) => {
      flowProgressRef.current = p;

      const heroOpacity = Math.max(0, 1 - Math.max(0, p - 0.08) * 3.85);
      if (heroStageRef.current) {
        heroStageRef.current.style.opacity = String(heroOpacity);
        heroStageRef.current.style.pointerEvents = heroOpacity > 0.08 ? 'auto' : 'none';
      }

      const ringOpacity = Math.min(1, Math.max(0, (p - 0.25) / 0.13));
      const ringDraw = Math.min(1, Math.max(0, (p - 0.24) / 0.26));
      const ringRotate = p * 92;
      const textReveal = Math.min(1, Math.max(0, (p - 0.3) / 0.38));

      if (ringWrapRef.current) {
        ringWrapRef.current.style.opacity = String(ringOpacity);
      }
      if (ringGroupRef.current) {
        ringGroupRef.current.setAttribute('transform', `rotate(${ringRotate} 250 250)`);
      }
      if (ringArcOuterRef.current) {
        ringArcOuterRef.current.setAttribute('stroke-dashoffset', String(Math.round((1 - ringDraw) * 340)));
      }
      if (ringArcInnerRef.current) {
        ringArcInnerRef.current.setAttribute('stroke-dashoffset', String(40 + Math.round((1 - ringDraw) * 180)));
      }
      ringDotRefs.current.forEach((dot) => {
        if (dot) dot.setAttribute('fill-opacity', String(ringDraw));
      });
      ringNodeRefs.current.forEach((node) => {
        if (node) node.style.opacity = String(ringDraw);
      });
      ringWordRefs.current.forEach((wordEl, idx) => {
        if (!wordEl) return;
        const wordStart = (idx / STATEMENT_WORD_COUNT) * 0.78;
        const wp = Math.min(1, Math.max(0, (textReveal - wordStart) / 0.24));
        wordEl.style.opacity = String(0.28 + wp * 0.72);
      });
    };

    const applyDialTicks = (ratio) => {
      const lit = Math.round(ratio * 60);
      dialTickRefs.current.forEach((line, i) => {
        if (line) {
          line.setAttribute('stroke', i < lit ? '#0b5cff' : 'rgba(11, 42, 143, 0.16)');
        }
      });
    };

    const animateCounter = (el) => {
      const raw = el.textContent.trim();
      const match = raw.match(/^([\d,]+)(.*)$/);
      if (!match) return;
      const target = parseInt(match[1].replace(/,/g, ''), 10);
      const suffix = match[2] || '';
      const hasComma = match[1].includes(',');
      const state = { val: 0 };
      gsap.to(state, {
        val: target,
        duration: 1.35,
        ease: 'power2.out',
        onUpdate: () => {
          const n = Math.round(state.val);
          el.textContent = (hasComma ? n.toLocaleString('en-US') : String(n)) + suffix;
        },
        onComplete: () => {
          el.textContent = raw;
        },
      });
    };

    const ctx = gsap.context(() => {
      if (route === '/') {
        // 1. Section 1 (#flow): scrub liquid wave, orbital ring, and statement words
        if (flowRef.current) {
          ScrollTrigger.create({
            trigger: flowRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            onUpdate: (self) => applyFlowProgress(self.progress),
          });
          applyFlowProgress(0);
        }

        // 2. Section 2 (#portfolio): soft emerge below white wave + card stagger
        if (rangeHeadRef.current && rangeRef.current) {
          gsap.fromTo(
            rangeHeadRef.current,
            { opacity: 0.55, y: 18 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: rangeRef.current,
                start: 'top 92%',
                end: 'top 42%',
                scrub: true,
              },
            }
          );
        }

        gsap.from('.product-card', {
          y: 34,
          opacity: 0,
          duration: 0.72,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#portfolio .track-viewport',
            start: 'top 85%',
            once: true,
          },
        });

        // 4. Section 3 (#glance): count-up numbers + parallax lab photo
        gsap.from('.fig-cell', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.fig-grid',
            start: 'top 84%',
            once: true,
            onEnter: () => {
              document.querySelectorAll('.fig-num').forEach(animateCounter);
            },
          },
        });

        gsap.fromTo(
          '.fig-photo img',
          { yPercent: -6, scale: 1.14 },
          {
            yPercent: 6,
            scale: 1.14,
            ease: 'none',
            scrollTrigger: {
              trigger: '.fig-photo',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        // 5. Section 4 (#prescription): counter + row cascade
        ScrollTrigger.create({
          trigger: '.rx-count-num',
          start: 'top 88%',
          once: true,
          onEnter: () => {
            const el = document.querySelector('.rx-count-num');
            if (el) animateCounter(el);
          },
        });

        gsap.from('.rx-item', {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.045,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.rx-table',
            start: 'top 86%',
            once: true,
          },
        });

        // 6. Section 5 (.forms): continuous radial dial scrub + step switch on desktop
        if (formsRef.current) {
          ScrollTrigger.create({
            trigger: formsRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            onUpdate: (self) => {
              if (window.innerWidth <= 991) return;
              formsProgressRef.current = self.progress;
              applyDialTicks(Math.max(0.05, self.progress));
              const idx = Math.min(
                DOSAGE_FORMS.length - 1,
                Math.floor(Math.min(0.999, self.progress) * DOSAGE_FORMS.length)
              );
              setActiveFormIdx((prev) => (prev === idx ? prev : idx));
            },
          });
        }

        // 7. Section 6 (#partners): bento grid batch wave
        ScrollTrigger.batch('.ptn-tile, .ptn-cta', {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.from(batch, {
              y: 28,
              opacity: 0,
              duration: 0.65,
              stagger: 0.06,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }),
        });

        // 8. Section 7 (#support) & Section 8 (#news)
        gsap.from('.help-card', {
          y: 30,
          opacity: 0,
          duration: 0.72,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.help-grid',
            start: 'top 85%',
            once: true,
          },
        });

        gsap.from('.news-card, .news-all-card', {
          y: 30,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#news .track-viewport',
            start: 'top 85%',
            once: true,
          },
        });
      }

      // Section headings masked reveal across all pages
      gsap.utils.toArray('.section-h2, .ptn-h2, .news-h2, .pf-h2').forEach((el) => {
        if (el.closest('#portfolio')) return;
        gsap.from(el, {
          y: 32,
          opacity: 0,
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity,clipPath',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Pre-footer (#contact) parallax + Section 11 (#reveal) outro slide-up
      gsap.fromTo(
        '.pf-bg img',
        { yPercent: -7, scale: 1.14 },
        {
          yPercent: 7,
          scale: 1.14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.pf-cta',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.reveal-wordmark',
        { yPercent: 26, opacity: 0.3 },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#reveal',
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    }, pageRef);

    // Lightweight scroll probe for header state (scroll strip + dark/light contrast)
    const onScrollProbe = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        const next = y > 24;
        return prev === next ? prev : next;
      });

      const probeY = 48;
      const portfolioEl = rangeRef.current;
      const onPortfolio = portfolioEl ? portfolioEl.getBoundingClientRect().top <= probeY : false;
      const darkSections = [
        '#flow',
        '.tx',
        '.ab-hero',
        '#quote',
        '#principles',
        '#contact',
        '#footer',
        '#reveal',
      ];
      let onDark = false;
      for (const sel of darkSections) {
        if (sel === '#flow' && onPortfolio) continue;
        const el = document.querySelector(sel);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= probeY) {
          onDark = true;
          break;
        }
      }
      setHeaderLight((prev) => (prev === !onDark ? prev : !onDark));
    };

    window.addEventListener('scroll', onScrollProbe, { passive: true });
    window.addEventListener('resize', onScrollProbe);
    onScrollProbe();

    // Pointer drag-scroll for desktop horizontal tracks
    const attachDragScroll = (el) => {
      if (!el) return () => {};
      let isDown = false;
      let startX = 0;
      let startLeft = 0;
      const onDown = (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        isDown = true;
        startX = e.clientX;
        startLeft = el.scrollLeft;
        el.classList.add('is-dragging');
      };
      const onMove = (e) => {
        if (!isDown) return;
        el.scrollLeft = startLeft - (e.clientX - startX);
      };
      const onUp = () => {
        if (!isDown) return;
        isDown = false;
        el.classList.remove('is-dragging');
      };
      el.addEventListener('pointerdown', onDown);
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
      return () => {
        el.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      };
    };

    const detachProdDrag = attachDragScroll(productTrackRef.current);
    const detachNewsDrag = attachDragScroll(newsTrackRef.current);

    return () => {
      detachProdDrag();
      detachNewsDrag();
      ctx.revert();
      gsap.ticker.remove(tickerTick);
      lenis.destroy();
      window.removeEventListener('scroll', onScrollProbe);
      window.removeEventListener('resize', onScrollProbe);
    };
  }, [route]);

  // Stagger mobile/fullscreen menu links on open
  useEffect(() => {
    if (!drawerOpen) return;
    const tween = gsap.fromTo(
      '.mm-links a',
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
    return () => tween.kill();
  }, [drawerOpen]);

  // Subtle FAQ list stagger on category switch
  useEffect(() => {
    const tween = gsap.fromTo(
      '.faq-item',
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, stagger: 0.045, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
    return () => tween.kill();
  }, [activeFaqCat]);

  // Close drawer/modal on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setModalMode(null);
        setSelectedProduct(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleTrackScroll = (ref, setProgress, count, setIndex) => {
    const el = ref.current;
    if (!el) return;
    const max = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = Math.min(1, Math.max(0, el.scrollLeft / max));
    setProgress(Math.max(0.18, ratio));
    if (setIndex && count) {
      const idx = Math.min(count - 1, Math.round(ratio * (count - 1)));
      setIndex(idx);
    }
  };

  const scrollTrackBy = (ref, dir) => {
    const el = ref.current;
    if (!el) return;
    const step = el.clientWidth * 0.45 * dir;
    el.scrollBy({ left: step, behavior: 'smooth' });
  };

  const activeForm = DOSAGE_FORMS[activeFormIdx];
  const illuminatedTicks = Math.round(((activeFormIdx + 1) / DOSAGE_FORMS.length) * 60);

  return (
    <div ref={pageRef} className="page">
      {/* Top Announcement Strip */}
      <div className={`nv-recall ${isScrolled ? 'is-hidden' : ''}`}>
        <div className="nv-recall-left">
          <span className="nv-recall-dot" />
          <span className="nv-recall-desktop-badge">{RECALL_NOTICE.badgeDesktop}</span>
          <span className="nv-recall-mobile-badge">{RECALL_NOTICE.badgeMobile}</span>
        </div>
        <div className="nv-recall-center">{RECALL_NOTICE.title}</div>
        <button
          type="button"
          className="nv-recall-right mono"
          onClick={() => setModalMode('recall')}
        >
          {RECALL_NOTICE.cta}
        </button>
      </div>

      {/* Fixed Header */}
      <header className={`top ${isScrolled ? 'is-scrolled' : ''} ${headerLight ? 'is-light' : ''}`}>
        <a
          href="/"
          className="top-brand"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/');
          }}
        >
          <CovalisWordmark compact />
        </a>

        <nav className="top-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive =
              (item.href === '/portfolio' && route === '/portfolio') ||
              (item.href === '/about' && route === '/about');
            return (
              <a
                key={item.label}
                href={item.href}
                className={isActive ? 'is-active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.href);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="top-actions">
          <button
            type="button"
            className="btn-contact-nav"
            onClick={() => openContact()}
          >
            Contact Us
          </button>
          <button
            type="button"
            className="btn-grid-menu"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
          >
            <GridDotsIcon />
          </button>
        </div>
      </header>

      {/* Full-screen Navigation Drawer */}
      <div className={`mm ${drawerOpen ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Site navigation">
        <div className="mm-top">
          <CovalisWordmark />
          <button type="button" className="mm-close" onClick={() => setDrawerOpen(false)}>
            Close
          </button>
        </div>

        <div className="mm-grid">
          <div className="mm-links">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.href);
                }}
              >
                <span>{item.label}</span>
                <ArrowRightIcon size={24} />
              </a>
            ))}
          </div>

          <div className="mm-meta">
            <div>
              <span className="mono">HEADQUARTERS</span>
              <strong>One Beacon Street, Suite 1400, Boston, MA 02108</strong>
            </div>
            <div>
              <span className="mono">SUPPLY &amp; MEDICAL DESK</span>
              <strong>supply@covalispharma.com · +1 (800) 555-0194</strong>
            </div>
          </div>
        </div>

        <div className="mono" style={{ fontSize: '0.75rem', opacity: 0.65 }}>
          COVALIS PHARMACEUTICALS LTD · FDA &amp; EMA COMPLIANT
        </div>
      </div>

      <main>
        {route === '/portfolio' ? (
          <PortfolioPage
            onSelectProduct={setSelectedProduct}
            showToast={showToast}
            copyValue={copyValue}
            scrollToSelector={scrollToSection}
          />
        ) : route === '/about' ? (
          <AboutPage
            onNavigate={navigateTo}
            showToast={showToast}
          />
        ) : (
          <>
            {/* SECTION 1: HERO + SCROLL OCEAN & SYSTEM RING */}
        <section id="flow" ref={flowRef} className="flow">
          <div className="flow-pin">
            <div className="ring-stage">
              <OceanShaderCanvas progressRef={flowProgressRef} />

              <div ref={ringWrapRef} className="ring-wrap" style={{ opacity: 0 }}>
                <svg className="ring-svg" viewBox="0 0 500 500" fill="none" aria-hidden="true">
                  <g ref={ringGroupRef} transform="rotate(0 250 250)">
                    <circle
                      ref={ringArcOuterRef}
                      cx="250"
                      cy="250"
                      r="224"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1"
                      strokeDasharray="340 130"
                      strokeDashoffset="340"
                    />
                    <circle
                      ref={ringArcInnerRef}
                      cx="250"
                      cy="250"
                      r="224"
                      stroke="rgba(255,255,255,0.75)"
                      strokeWidth="1.5"
                      strokeDasharray="115 1295"
                      strokeDashoffset="220"
                    />
                    <circle
                      ref={(el) => {
                        ringDotRefs.current[0] = el;
                      }}
                      cx="250"
                      cy="26"
                      r="4.5"
                      fill="#ffffff"
                      fillOpacity="0"
                    />
                    <circle
                      ref={(el) => {
                        ringDotRefs.current[1] = el;
                      }}
                      cx="444"
                      cy="362"
                      r="4.5"
                      fill="#ffffff"
                      fillOpacity="0"
                    />
                    <circle
                      ref={(el) => {
                        ringDotRefs.current[2] = el;
                      }}
                      cx="56"
                      cy="362"
                      r="4.5"
                      fill="#ffffff"
                      fillOpacity="0"
                    />
                  </g>
                </svg>

                <span
                  ref={(el) => {
                    ringNodeRefs.current[0] = el;
                  }}
                  className="ring-node is-top"
                  style={{ opacity: 0 }}
                >
                  01 CLINICAL FORMULATION
                </span>
                <span
                  ref={(el) => {
                    ringNodeRefs.current[1] = el;
                  }}
                  className="ring-node is-br"
                  style={{ opacity: 0 }}
                >
                  02 GMP PRODUCTION
                </span>
                <span
                  ref={(el) => {
                    ringNodeRefs.current[2] = el;
                  }}
                  className="ring-node is-bl"
                  style={{ opacity: 0 }}
                >
                  03 GLOBAL SUPPLY
                </span>

                <h2 className="ring-statement">
                  {(() => {
                    let wordIndex = 0;
                    return STATEMENT_LINES.map((line, lineIdx) => (
                      <span key={lineIdx} className="ring-line">
                        {line.map((word, wIdx) => {
                          const idx = wordIndex++;
                          return (
                            <React.Fragment key={`${lineIdx}-${wIdx}`}>
                              <span
                                ref={(el) => {
                                  ringWordRefs.current[idx] = el;
                                }}
                                className="ring-word"
                                style={{ opacity: 0.28 }}
                              >
                                {word}
                              </span>
                              {wIdx < line.length - 1 ? ' ' : ''}
                            </React.Fragment>
                          );
                        })}
                      </span>
                    ));
                  })()}
                </h2>
              </div>
            </div>

            <div ref={heroStageRef} className="hero-stage">
              <div className="hero-media">
                <img
                  src="/images/hero-portrait.jpg"
                  alt="Side-profile studio portrait holding a translucent blue softgel capsule"
                />
              </div>
              <div className="hero-scrim" />

              <div className="hero-content">
                <h1 className="hero-h1">
                  Precision Care,
                  <br />
                  Delivered Daily
                </h1>

                <button
                  type="button"
                  className="about-cta-card"
                  onClick={() => navigateTo('/about')}
                >
                  <span>Explore Covalis</span>
                  <span className="about-arrow">
                    <ArrowRightIcon size={18} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: CONSUMER HEALTHCARE PRODUCT CAROUSEL */}
        <section id="portfolio" ref={rangeRef} className="range">
          <PortfolioWaveCap />
          <div ref={rangeHeadRef} className="range-head">
            <div>
              <p className="kicker">PORTFOLIO · EVERYDAY CARE</p>
              <h2 className="section-h2">
                Trusted formulas.
                <br />
                Wider reach.
              </h2>
            </div>

            <div className="range-head-right">
              <span className="slide-counter tabular">
                {String(activeProductIdx + 1).padStart(2, '0')} /{' '}
                {String(CONSUMER_PRODUCTS.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                className="btn-cobalt"
                onClick={() => navigateTo('/portfolio')}
              >
                <span>Explore Full Portfolio</span>
                <ArrowRightIcon size={16} />
              </button>
            </div>
          </div>

          <div
            ref={productTrackRef}
            className="track-viewport"
            onScroll={() =>
              handleTrackScroll(
                productTrackRef,
                setProductProgress,
                CONSUMER_PRODUCTS.length,
                setActiveProductIdx
              )
            }
          >
            <div className="track-row">
              {CONSUMER_PRODUCTS.map((item) => (
                <article key={item.id} className="product-card">
                  <div className="product-media">
                    <span className="product-tag">{item.tag}</span>
                    <img src={item.image} alt={`${item.name} packaging`} loading="lazy" />
                  </div>

                  <div className="product-footer">
                    <h3 className="product-title">{item.name}</h3>

                    <div className="dose-list">
                      {item.doses.map((d) => (
                        <div key={`${item.id}-${d.active}`} className="dose-chip">
                          <span className="dose-active">{d.active}</span>
                          <span className="dose-strength tabular">{d.strength}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="carousel-controls">
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ transform: `scaleX(${productProgress})` }}
              />
            </div>

            <div className="icon-square-group">
              <button
                type="button"
                className="btn-square"
                aria-label="Previous products"
                onClick={() => scrollTrackBy(productTrackRef, -1)}
              >
                <ArrowLeftIcon size={15} />
              </button>
              <button
                type="button"
                className="btn-square"
                aria-label="Next products"
                onClick={() => scrollTrackBy(productTrackRef, 1)}
              >
                <ArrowRightIcon size={15} />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 3: COVALIS IN NUMBERS */}
        <section id="glance" className="fig">
          <div className="fig-in">
            <div className="fig-photo">
              <img
                src="/images/lab-microscope.jpg"
                alt="Pharmaceutical quality control scientist inspecting samples at a microscope"
                loading="lazy"
              />
            </div>

            <div className="fig-right">
              <div className="fig-grid">
                {GLANCE_METRICS.map((m) => (
                  <div key={m.label} className="fig-cell">
                    <span className="fig-num tabular">{m.value}</span>
                    <span className="fig-label">{m.label}</span>
                  </div>
                ))}
              </div>

              <p className="fig-summary">
                Established in 2011, Covalis Pharmaceuticals develops, manufactures, and distributes
                GMP-certified specialty generics and everyday healthcare therapies across North
                America and Europe.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: PRESCRIPTION MEDICINES */}
        <section id="prescription" className="rx">
          <div className="rx-top">
            <div>
              <p className="kicker">CLINICAL PORTFOLIO · RX</p>
              <h2 className="section-h2">
                Prescription
                <br />
                Therapies
              </h2>
            </div>

            <div className="rx-count-box">
              <span className="rx-count-num tabular">18</span>
              <span className="rx-count-caption">
                Hospital and community prescription therapies for licensed clinicians
              </span>
            </div>
          </div>

          <div className="rx-table">
            <div className="rx-head-row">
              <span>PRODUCT</span>
              <span>ACTIVE INGREDIENT</span>
              <span>STRENGTH</span>
              <span>FORM</span>
              <span />
            </div>

            {RX_MEDICINES.map((rx) => {
              const isOpen = openRxId === rx.id;
              return (
                <div key={rx.id} className={`rx-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="rx-row-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenRxId(isOpen ? null : rx.id)}
                  >
                    <span className="rx-prod">{rx.product}</span>
                    <span className="rx-active-col">{rx.active}</span>
                    <span className="rx-strengths">
                      {rx.strengths.map((s) => (
                        <span key={s} className="rx-pill tabular">
                          {s}
                        </span>
                      ))}
                    </span>
                    <span className="rx-form-col">{rx.form}</span>
                    <PlusIcon className="rx-plus" />
                  </button>

                  <div className="rx-drawer">
                    <div className="rx-drawer-inner">
                      <div className="rx-drawer-content">
                        <div className="rx-meta-chips">
                          <div className="rx-meta-item">
                            <small>PACK SIZE</small>
                            <span>{rx.packSize}</span>
                          </div>
                          <div className="rx-meta-item">
                            <small>REFERENCE BRAND</small>
                            <span>{rx.reference}</span>
                          </div>
                          <div className="rx-meta-item">
                            <small>SCHEDULE</small>
                            <span>{rx.schedule}</span>
                          </div>
                        </div>

                        <div className="rx-pdf-links">
                          <button
                            type="button"
                            className="rx-doc-btn"
                            onClick={() =>
                              showToast(`PRODUCT INFORMATION (${rx.product.toUpperCase()}) REQUESTED`)
                            }
                          >
                            Product Information ↗
                          </button>
                          <button
                            type="button"
                            className="rx-doc-btn"
                            onClick={() =>
                              showToast(
                                `CONSUMER MEDICINE INFO (${rx.product.toUpperCase()}) REQUESTED`
                              )
                            }
                          >
                            Consumer Medicine Info ↗
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rx-foot">
            <div className="trade-copy">
              <span className="mono" style={{ color: 'var(--color-muted-navy)' }}>
                INSTITUTIONAL SUPPLY
              </span>
              <button type="button" onClick={() => copyValue('supply@covalispharma.com')}>
                supply@covalispharma.com
              </button>
            </div>

            <button
              type="button"
              className="btn-cobalt"
              onClick={() => {
                setEnquirySent(false);
                setModalMode('contact');
              }}
            >
              <span>Request Full Formulary</span>
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </section>

        {/* SECTION 5: DOSAGE FORMS 3D SHOWCASE */}
        <section ref={formsRef} className="forms">
          <div className="forms-stick">
            <div className="forms-nav">
              {DOSAGE_FORMS.map((f, idx) => (
                <button
                  key={f.id}
                  type="button"
                  className={`form-tab ${activeFormIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveFormIdx(idx)}
                >
                  <span className="form-tab-code tabular">{f.code}</span>
                  <span className="form-tab-name">{f.name}</span>
                </button>
              ))}
            </div>

            <div className="forms-center">
              <svg className="dial-svg" viewBox="0 0 400 400" aria-hidden="true">
                {Array.from({ length: 60 }).map((_, i) => {
                  const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
                  const r1 = 174;
                  const r2 = i % 5 === 0 ? 192 : 186;
                  const x1 = 200 + Math.cos(angle) * r1;
                  const y1 = 200 + Math.sin(angle) * r1;
                  const x2 = 200 + Math.cos(angle) * r2;
                  const y2 = 200 + Math.sin(angle) * r2;
                  const active = i < illuminatedTicks;
                  return (
                    <line
                      key={i}
                      ref={(el) => {
                        dialTickRefs.current[i] = el;
                      }}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={active ? '#0b5cff' : 'rgba(11, 42, 143, 0.16)'}
                      strokeWidth={i % 5 === 0 ? 2 : 1.25}
                      strokeLinecap="round"
                    />
                  );
                })}
              </svg>
              <DosageFormsCanvas
                activeIndex={activeFormIdx}
                scrollProgressRef={formsProgressRef}
              />
            </div>

            <div className="forms-detail">
              <span className="forms-counter tabular">
                {String(activeFormIdx + 1).padStart(2, '0')} /{' '}
                {String(DOSAGE_FORMS.length).padStart(2, '0')}
              </span>
              <p className="forms-desc">{activeForm.description}</p>
              <p className="forms-examples">{activeForm.examples}</p>
            </div>
          </div>
        </section>

        {/* SECTION 6: RETAIL PARTNERS BENTO GRID */}
        <section id="partners" className="ptn">
          <div className="ptn-head">
            <h2 className="ptn-h2">
              Trusted by national pharmacy chains and healthcare networks.
            </h2>
          </div>

          <div className="ptn-grid">
            {PARTNER_TILES.map((tile) => (
              <div
                key={tile.id}
                className="ptn-tile"
                style={{ gridColumn: tile.col, gridRow: tile.row }}
              >
                <div className="ptn-logo-box">
                  <PartnerMark id={tile.id} />
                </div>
                <span className="ptn-label">{tile.mono}</span>
              </div>
            ))}

            <button
              type="button"
              className="ptn-cta"
              onClick={() => {
                setEnquirySent(false);
                setModalMode('contact');
              }}
            >
              <span className="mono" style={{ fontSize: '0.75rem', opacity: 0.88 }}>
                PHARMACY · HOSPITAL · RETAIL
              </span>
              <div className="ptn-cta-bottom">
                <span>Partner Network</span>
                <ArrowRightIcon size={18} />
              </div>
            </button>
          </div>
        </section>

        {/* SECTION 7: INFORMATION & SUPPORT */}
        <section id="support" className="help">
          <p className="kicker">CLINICAL SUPPORT · RESOURCES</p>
          <div className="help-grid">
            <article className="help-card">
              <div>
                <h3 className="help-h3">For Patients</h3>
                <p className="help-intro">
                  Patient medication guides, clear dosing instructions, and 24/7 pharmacovigilance
                  support for daily therapies.
                </p>
              </div>

              <div>
                <div className="help-links">
                  <button
                    type="button"
                    className="help-link-row"
                    style={{ width: '100%' }}
                    onClick={() => scrollToSection('#prescription')}
                  >
                    <span>Medication Guides</span>
                    <ArrowRightIcon size={20} />
                  </button>
                  <button
                    type="button"
                    className="help-link-row"
                    style={{ width: '100%' }}
                    onClick={() => {
                      setEnquirySent(false);
                      setModalMode('contact');
                    }}
                  >
                    <span>Report an adverse event</span>
                    <ArrowRightIcon size={20} />
                  </button>
                </div>

                <div className="help-card-foot">
                  <span>PHARMACOVIGILANCE</span>
                  <button type="button" onClick={() => copyValue('+1 (800) 555-0194')}>
                    +1 (800) 555-0194
                  </button>
                  <button type="button" onClick={() => copyValue('safety@covalispharma.com')}>
                    safety@covalispharma.com
                  </button>
                </div>
              </div>
            </article>

            <article className="help-card is-dark">
              <div>
                <h3 className="help-h3">
                  For Healthcare
                  <br />
                  Professionals
                </h3>
                <p className="help-intro">
                  Bioequivalence summaries, regulatory dossiers, and institutional supply ordering for
                  hospital systems and retail pharmacies.
                </p>
              </div>

              <div>
                <div className="help-links">
                  <button
                    type="button"
                    className="help-link-row"
                    style={{ width: '100%' }}
                    onClick={() => scrollToSection('#prescription')}
                  >
                    <span>Prescription Formulary</span>
                    <ArrowRightIcon size={20} />
                  </button>
                  <button
                    type="button"
                    className="help-link-row"
                    style={{ width: '100%' }}
                    onClick={() => {
                      setEnquirySent(false);
                      setModalMode('contact');
                    }}
                  >
                    <span>Medical Information</span>
                    <ArrowRightIcon size={20} />
                  </button>
                  <button
                    type="button"
                    className="help-link-row"
                    style={{ width: '100%' }}
                    onClick={() => copyValue('supply@covalispharma.com')}
                  >
                    <span>Institutional Supply</span>
                    <ArrowRightIcon size={20} />
                  </button>
                </div>

                <div className="help-card-foot">
                  <span>MEDICAL DESK</span>
                  <button type="button" onClick={() => copyValue('+1 (800) 555-0194')}>
                    +1 (800) 555-0194
                  </button>
                  <button type="button" onClick={() => copyValue('medinfo@covalispharma.com')}>
                    medinfo@covalispharma.com
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* SECTION 8: LATEST NEWS CAROUSEL */}
        <section id="news" className="news">
          <div className="news-head">
            <div className="news-title-row">
              <h2 className="news-h2">Latest News</h2>
              <button
                type="button"
                className="news-view-all"
                onClick={() => scrollTrackBy(newsTrackRef, 1)}
              >
                View All
              </button>
            </div>

            <div className="icon-square-group">
              <button
                type="button"
                className="btn-square"
                aria-label="Previous news"
                onClick={() => scrollTrackBy(newsTrackRef, -1)}
              >
                <ArrowLeftIcon size={15} />
              </button>
              <button
                type="button"
                className="btn-square"
                aria-label="Next news"
                onClick={() => scrollTrackBy(newsTrackRef, 1)}
              >
                <ArrowRightIcon size={15} />
              </button>
            </div>
          </div>

          <div
            ref={newsTrackRef}
            className="track-viewport"
            onScroll={() => handleTrackScroll(newsTrackRef, setNewsProgress)}
          >
            <div className="track-row">
              {NEWS_ITEMS.map((item) => (
                <article key={item.id} className="news-card">
                  <div className="news-thumb">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                  <p className="news-meta tabular">
                    {item.date} · {item.category}
                  </p>
                  <h3 className="news-headline">{item.title}</h3>
                </article>
              ))}

              <button
                type="button"
                className="news-all-card"
                onClick={() => showToast('OPENING FULL NEWS ARCHIVE')}
              >
                <span className="mono" style={{ fontSize: '0.78rem', opacity: 0.85 }}>
                  PRESS &amp; INSIGHTS
                </span>
                <div className="ptn-cta-bottom">
                  <span>All news</span>
                  <ArrowRightIcon size={18} />
                </div>
              </button>
            </div>
          </div>

          <div className="carousel-controls">
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ transform: `scaleX(${newsProgress})` }}
              />
            </div>
          </div>
        </section>

        {/* SECTION 9: FAQS */}
        <section id="faq" className="faq">
          <div className="faq-grid">
            <div>
              <h2 className="section-h2">FAQs</h2>
              <p className="faq-sub">
                Answers on Covalis quality systems, clinical manufacturing, and global medicine
                supply.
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
          </>
        )}

        {/* SECTION 10: PRE-FOOTER CONTACT CTA (SHARED ACROSS PAGES) */}
        <section id="contact" className="pf-cta">
          <div className="pf-bg">
            <img
              src="/images/lab-microscope.jpg"
              alt="Covalis pharmaceutical researcher working inside clinical laboratory"
              loading="lazy"
            />
          </div>
          <div className="pf-scrim" />

          <div className="pf-inner">
            <h2 className="pf-h2">
              Built Together for
              <br />
              Modern Healthcare
            </h2>

            <div className="pf-bottom">
              <p className="pf-copy">
                Partner with Covalis for private-label manufacturing, hospital formulary supply,
                and regulatory dossier licensing.
              </p>

              <button
                type="button"
                className="about-cta-card"
                onClick={() => openContact()}
              >
                <span>Connect with Us</span>
                <span className="about-arrow">
                  <ArrowRightIcon size={18} />
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 11: FOOTER */}
      <footer id="footer" className="foot">
        <div className="foot-top">
          <div>
            <CovalisWordmark />
          </div>

          <div>
            <p className="foot-col-title">EXPLORE</p>
            <div className="foot-links">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.href);
                  }}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/#faq"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/#faq');
                }}
              >
                FAQ
              </a>
            </div>
          </div>

          <div>
            <p className="foot-col-title">LEGAL</p>
            <div className="foot-links">
              <button type="button" onClick={() => showToast('PRIVACY POLICY PREVIEW')}>
                Privacy Policy
              </button>
              <button type="button" onClick={() => showToast('TERMS OF USE PREVIEW')}>
                Terms of Use
              </button>
              <button type="button" onClick={() => showToast('COOKIE POLICY PREVIEW')}>
                Cookie Policy
              </button>
            </div>
          </div>

          <div>
            <p className="foot-col-title">CONTACT</p>
            <div className="foot-links">
              <button
                type="button"
                onClick={() => {
                  setEnquirySent(false);
                  setModalMode('contact');
                }}
              >
                Contact
              </button>
              <button type="button" onClick={() => copyValue('info@covalispharma.com')}>
                info@covalispharma.com
              </button>
              <button type="button" onClick={() => copyValue('+1 (800) 555-0194')}>
                +1 (800) 555-0194
              </button>
            </div>
          </div>
        </div>

        <div className="foot-mid">
          <div>
            <p className="foot-desc">
              Covalis Pharmaceuticals Ltd. is committed to delivering reliable, GMP-certified
              medicines to community pharmacies, hospitals, and retail health networks.
            </p>
            <a
              href="#footer"
              className="foot-social"
              onClick={(e) => {
                e.preventDefault();
                showToast('LINKEDIN: @COVALIS-PHARMA');
              }}
            >
              <span className="foot-li-badge">in</span>
              <span>covalispharma</span>
            </a>
          </div>

          <div>
            <p className="foot-col-title">FIND US</p>
            <p className="foot-address">
              One Beacon Street, Suite 1400
              <br />
              Boston, MA 02108, USA
            </p>
          </div>
        </div>

        <div className="foot-base">
          <span>© 2026 COVALIS PHARMACEUTICALS LTD.</span>
          <span>ALL RIGHTS RESERVED.</span>
          <button
            type="button"
            style={{ textAlign: 'left' }}
            onClick={() => showToast('COOKIE PREFERENCES SAVED')}
          >
            MANAGE COOKIES
          </button>
          <span>CLINICAL FORMULATION SYSTEM</span>
        </div>
      </footer>

      {/* REVEAL OUTRO */}
      <section id="reveal" className="reveal" aria-label="Covalis brand reveal">
        <RevealLiquidCanvas />
        <div className="reveal-scrim" />
        <GiantRevealWordmark />
      </section>

      {/* CONTACT / RECALL MODAL */}
      {modalMode && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalMode(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                {modalMode === 'recall' ? 'Product Recall Notice' : 'Partner & Trade Enquiry'}
              </h3>
              <button
                type="button"
                className="btn-square"
                aria-label="Close modal"
                onClick={() => setModalMode(null)}
              >
                <span style={{ transform: 'rotate(45deg)', display: 'inline-flex' }}>
                  <PlusIcon size={16} />
                </span>
              </button>
            </div>

            {modalMode === 'recall' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p className="mono" style={{ fontSize: '0.78rem', color: 'var(--color-cobalt)' }}>
                  BATCH QUALITY ADVISORY · VOLUNTARY LOT CHECK
                </p>
                <p style={{ lineHeight: 1.55 }}>
                  This precautionary lot review applies to select distribution packs of{' '}
                  <strong>{RECALL_NOTICE.title}</strong> due to a secondary carton barcode print
                  contrast variance. Product potency and safety remain unaffected.
                </p>
                <p style={{ lineHeight: 1.55, color: 'var(--color-muted-navy)' }}>
                  Patients and pharmacists may contact our 24/7 Pharmacovigilance desk on{' '}
                  <strong>+1 (800) 555-0194</strong> for lot verification assistance.
                </p>
              </div>
            ) : enquirySent ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p style={{ fontSize: '1.2rem', fontWeight: 500 }}>
                  Enquiry logged for review.
                </p>
                <p style={{ color: 'var(--color-muted-navy)', lineHeight: 1.55 }}>
                  Our Boston commercial &amp; medical affairs desk responds to institutional and
                  clinical enquiries within one business day.
                </p>
                <button
                  type="button"
                  className="btn-cobalt"
                  onClick={() => setModalMode(null)}
                >
                  <span>Return to page</span>
                  <ArrowRightIcon size={16} />
                </button>
              </div>
            ) : (
              <form
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
                onSubmit={(e) => {
                  e.preventDefault();
                  setEnquirySent(true);
                }}
              >
                <div className="modal-field">
                  <label htmlFor="enq-name">FULL NAME / ORGANISATION</label>
                  <input id="enq-name" type="text" required placeholder="Dr. Elena Vance · Veridian Rx" />
                </div>
                <div className="modal-field">
                  <label htmlFor="enq-email">WORK EMAIL</label>
                  <input id="enq-email" type="email" required placeholder="buyer@organisation.com" />
                </div>
                <div className="modal-field">
                  <label htmlFor="enq-type">ENQUIRY TYPE</label>
                  <select
                    id="enq-type"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                  >
                    <option>Retail &amp; Grocery Partnership</option>
                    <option>Hospital &amp; Pharmacy Trade Orders</option>
                    <option>Medical Information / Pharmacovigilance</option>
                    <option>Dossier Licensing</option>
                  </select>
                </div>
                <div className="modal-field">
                  <label htmlFor="enq-msg">MESSAGE</label>
                  <textarea id="enq-msg" rows="3" required placeholder="Share SKU volume, pack requirements, or query..." />
                </div>
                <button type="submit" className="btn-cobalt">
                  <span>Submit Enquiry</span>
                  <ArrowRightIcon size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {selectedProduct && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedProduct(null)}
        >
          <div className="modal-card pf-spec-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p className="mono" style={{ fontSize: '0.72rem', color: 'var(--color-cobalt)', marginBottom: '0.35rem' }}>
                  {selectedProduct.tag}
                </p>
                <h3 className="modal-title">{selectedProduct.name}</h3>
              </div>
              <button
                type="button"
                className="btn-square"
                aria-label="Close product specification"
                onClick={() => setSelectedProduct(null)}
              >
                <span style={{ transform: 'rotate(45deg)', display: 'inline-flex' }}>
                  <PlusIcon size={16} />
                </span>
              </button>
            </div>

            <div className="pf-spec-body">
              <div className="pf-spec-img">
                <img src={selectedProduct.image} alt={`${selectedProduct.name} packaging`} />
              </div>

              <div className="pf-spec-meta">
                <p className="pf-spec-sub">{selectedProduct.subtitle}</p>
                <div className="dose-list">
                  {selectedProduct.doses.map((d) => (
                    <div key={`${selectedProduct.id}-${d.active}`} className="dose-chip">
                      <span className="dose-active">{d.active}</span>
                      <span className="dose-strength tabular">{d.strength}</span>
                    </div>
                  ))}
                </div>
                <p className="pf-spec-note">
                  Manufactured under PIC/S GMP standards with full unit serialization. Contact our
                  Medical Information desk on <strong>+1 (800) 555-0194</strong> for full pack
                  artwork and wholesale distribution codes.
                </p>
                <div className="rx-pdf-links">
                  <button
                    type="button"
                    className="rx-doc-btn"
                    onClick={() =>
                      showToast(`CONSUMER MEDICINE INFO (${selectedProduct.name.toUpperCase()}) REQUESTED`)
                    }
                  >
                    Consumer Medicine Info ↗
                  </button>
                  <button
                    type="button"
                    className="rx-doc-btn"
                    onClick={() => {
                      const prodName = selectedProduct.name;
                      setSelectedProduct(null);
                      openContact('Hospital & Pharmacy Trade Orders');
                      showToast(`ENQUIRY OPENED FOR ${prodName.toUpperCase()}`);
                    }}
                  >
                    Trade Enquiry ↗
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {toastMsg && (
        <div className="toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
