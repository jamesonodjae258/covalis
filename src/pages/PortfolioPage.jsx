import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  PORTFOLIO_HERO_SLIDES,
  PORTFOLIO_NUMBERS,
  PHARMACY_HERO_PRODUCTS,
  PHARMACY_BRAND_PRODUCTS,
  GROCERY_PRODUCTS,
  RX_MEDICINES,
  FAQ_CATEGORIES,
} from '../data/siteData.js';
import { ArrowLeftIcon, ArrowRightIcon, PlusIcon } from '../components/Icons.jsx';

const SLIDE_DURATION_MS = 4200;

export default function PortfolioPage({
  onSelectProduct,
  showToast,
  copyValue,
  scrollToSelector,
}) {
  const pageRef = useRef(null);
  const slideRefs = useRef([]);
  const wordRef = useRef(null);
  const progBarRef = useRef(null);
  const prevSlideRef = useRef(0);

  const [slideIdx, setSlideIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('PHARMACY'); // 'PHARMACY' | 'GROCERY' | 'PRESCRIPTION'
  const [searchQuery, setSearchQuery] = useState('');
  const [openRxId, setOpenRxId] = useState(null);
  const [activeFaqCat, setActiveFaqCat] = useState('PRODUCTS');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const pharmacyAll = useMemo(
    () => [...PHARMACY_HERO_PRODUCTS, ...PHARMACY_BRAND_PRODUCTS],
    []
  );
  const totalCount = pharmacyAll.length + GROCERY_PRODUCTS.length + RX_MEDICINES.length;

  const matchesSearch = (item) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    const doses = item.doses.map((d) => `${d.active} ${d.strength}`).join(' ').toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q) ||
      doses.includes(q)
    );
  };

  const filteredPharmacyHero = useMemo(
    () => PHARMACY_HERO_PRODUCTS.filter(matchesSearch),
    [searchQuery]
  );
  const filteredPharmacyBrands = useMemo(
    () => PHARMACY_BRAND_PRODUCTS.filter(matchesSearch),
    [searchQuery]
  );
  const filteredGrocery = useMemo(
    () => GROCERY_PRODUCTS.filter(matchesSearch),
    [searchQuery]
  );
  const filteredRx = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return RX_MEDICINES;
    return RX_MEDICINES.filter(
      (rx) =>
        rx.product.toLowerCase().includes(q) ||
        rx.active.toLowerCase().includes(q) ||
        rx.form.toLowerCase().includes(q) ||
        rx.strengths.some((s) => s.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  // Intro clip-path wipe + word entrance + scroll count-up on #numbers
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.tx-media',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'power3.out' }
      );

      gsap.from('.tx-reveal-item', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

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
          duration: 1.25,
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

      gsap.from('.nx-cell', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.nx-grid',
          start: 'top 86%',
          once: true,
          onEnter: () => {
            document.querySelectorAll('.nx-num').forEach(animateCounter);
          },
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Auto-advance 6-slide hero carousel + animate progress bar & clip-path Ken Burns transition
  useEffect(() => {
    const prev = prevSlideRef.current;
    const nextEl = slideRefs.current[slideIdx];
    const prevEl = slideRefs.current[prev];

    if (nextEl) {
      const nextImg = nextEl.querySelector('img');
      if (prev !== slideIdx && prevEl) {
        gsap.set(prevEl, { zIndex: 1 });
        gsap.set(nextEl, { zIndex: 2, clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.to(prevEl, { yPercent: -10, duration: 0.9, ease: 'power3.inOut' });
        gsap.to(nextEl, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.9,
          ease: 'power3.inOut',
          onComplete: () => {
            gsap.set(prevEl, { yPercent: 0, zIndex: 0 });
          },
        });
      } else {
        gsap.set(nextEl, { zIndex: 2, clipPath: 'inset(0% 0% 0% 0%)' });
      }

      if (nextImg) {
        gsap.fromTo(
          nextImg,
          { scale: 1.16 },
          { scale: 1.0, duration: 4.5, ease: 'power1.out', overwrite: 'auto' }
        );
      }
    }

    if (wordRef.current) {
      gsap.fromTo(
        wordRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }

    if (progBarRef.current) {
      gsap.killTweensOf(progBarRef.current);
      gsap.fromTo(
        progBarRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: SLIDE_DURATION_MS / 1000, ease: 'none' }
      );
    }

    prevSlideRef.current = slideIdx;

    const timer = setTimeout(() => {
      setSlideIdx((i) => (i + 1) % PORTFOLIO_HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);

    return () => clearTimeout(timer);
  }, [slideIdx]);

  // FAQ stagger on category switch
  useEffect(() => {
    const tween = gsap.fromTo(
      '.faq-item',
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, stagger: 0.045, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
    return () => tween.kill();
  }, [activeFaqCat]);

  const jumpToCatalogue = (tab) => {
    setActiveTab(tab);
    scrollToSelector('#index');
  };

  const currentSlide = PORTFOLIO_HERO_SLIDES[slideIdx];

  const renderProductCard = (item, showChannelBadge = false) => (
    <article key={item.id} className="pf-card">
      <button
        type="button"
        className="product-media pf-media-btn"
        aria-label={`View specifications for ${item.name}`}
        onClick={() => onSelectProduct(item)}
      >
        <span className="product-tag">{item.tag}</span>
        {showChannelBadge && item.channelBadge && (
          <span className="pf-channel-badge">{item.channelBadge}</span>
        )}
        <img
          src={item.image}
          alt={`${item.name} packaging`}
          className="pf-card-img-base"
          loading="lazy"
        />
        {item.hoverImage && (
          <img
            src={item.hoverImage}
            alt=""
            aria-hidden="true"
            className="pf-card-img-hover"
            loading="lazy"
          />
        )}
      </button>

      <div className="pf-card-body">
        <div className="pf-card-top">
          <div>
            <h3 className="product-title">{item.name}</h3>
            <p className="pf-card-pack">
              {item.brand} · {item.packInfo}
            </p>
          </div>
        </div>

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
  );

  return (
    <div ref={pageRef}>
      {/* SECTION 1: PORTFOLIO PHOTOGRAPHIC CAROUSEL HERO */}
      <section id="hero" className="tx" aria-label="Portfolio">
        <div className="tx-media" aria-hidden="true">
          <div className="tx-imgs">
            {PORTFOLIO_HERO_SLIDES.map((s, idx) => (
              <div
                key={s.id}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                className="tx-slide"
                style={{ zIndex: idx === 0 ? 2 : 0 }}
              >
                <img src={s.image} alt={s.alt} />
              </div>
            ))}
          </div>
          <div className="tx-shade" />
        </div>

        <div className="tx-bottom">
          <div className="tx-meta tx-reveal-item">
            <span className="mono">PORTFOLIO · {totalCount} PRODUCTS</span>
            <span className="mono tabular">
              {String(slideIdx + 1).padStart(2, '0')} /{' '}
              {String(PORTFOLIO_HERO_SLIDES.length).padStart(2, '0')}
            </span>
          </div>

          <div className="tx-prog-row tx-reveal-item">
            <div className="tx-prog-track">
              <div ref={progBarRef} className="tx-prog" />
            </div>

            <div className="icon-square-group tx-arrows">
              <button
                type="button"
                className="btn-square btn-square-light"
                aria-label="Previous slide"
                onClick={() =>
                  setSlideIdx(
                    (i) => (i - 1 + PORTFOLIO_HERO_SLIDES.length) % PORTFOLIO_HERO_SLIDES.length
                  )
                }
              >
                <ArrowLeftIcon size={15} />
              </button>
              <button
                type="button"
                className="btn-square btn-square-light"
                aria-label="Next slide"
                onClick={() =>
                  setSlideIdx((i) => (i + 1) % PORTFOLIO_HERO_SLIDES.length)
                }
              >
                <ArrowRightIcon size={15} />
              </button>
            </div>
          </div>

          <div className="tx-row tx-reveal-item">
            <h1 className="tx-h">
              <span>Quality medicines for </span>
              <a
                ref={wordRef}
                href="#index"
                className="tx-word"
                aria-live="polite"
                onClick={(e) => {
                  e.preventDefault();
                  jumpToCatalogue(currentSlide.targetTab);
                }}
              >
                {currentSlide.phrase}
              </a>
            </h1>

            <div className="tx-actions">
              <button
                type="button"
                className="tx-about is-white"
                onClick={() => jumpToCatalogue('PRESCRIPTION')}
              >
                <span>Prescription medicines</span>
                <ArrowRightIcon size={16} />
              </button>
              <button
                type="button"
                className="tx-about"
                onClick={() => jumpToCatalogue('PHARMACY')}
              >
                <span>Browse all products</span>
                <ArrowRightIcon size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PORTFOLIO IN NUMBERS */}
      <section id="numbers" className="nx" aria-label="Portfolio in numbers">
        <p className="kicker">PORTFOLIO IN NUMBERS</p>
        <p className="nx-lede">
          Consumer healthcare and prescription medicines, supplied across North America and
          Europe with our partners.
        </p>

        <div className="nx-grid">
          {PORTFOLIO_NUMBERS.map((m) => (
            <div key={m.label} className="nx-cell">
              <span className="nx-num tabular">{m.value}</span>
              <span className="fig-label">{m.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: ALL PRODUCTS INDEX */}
      <section id="index" className="pf-index" aria-label="All products">
        <div className="pf-index-head">
          <p className="kicker">FULL PORTFOLIO · {totalCount} PRODUCTS</p>
          <h2 className="section-h2">Find a medicine</h2>
        </div>

        <div className="pf-filters">
          <div className="pf-tabs" role="tablist" aria-label="Portfolio channels">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'PHARMACY'}
              className={`faq-tab ${activeTab === 'PHARMACY' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('PHARMACY')}
            >
              Pharmacy <span className="tabular">{pharmacyAll.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'GROCERY'}
              className={`faq-tab ${activeTab === 'GROCERY' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('GROCERY')}
            >
              Grocery <span className="tabular">{GROCERY_PRODUCTS.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'PRESCRIPTION'}
              className={`faq-tab ${activeTab === 'PRESCRIPTION' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('PRESCRIPTION')}
            >
              Prescription <span className="tabular">{RX_MEDICINES.length}</span>
            </button>
          </div>

          <div className="pf-search-wrap">
            <label htmlFor="portfolio-search" className="sr-only">
              Product, brand or active ingredient
            </label>
            <input
              id="portfolio-search"
              type="search"
              className="pf-search-input"
              placeholder="Product, brand or active ingredient"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* PHARMACY TAB */}
        {activeTab === 'PHARMACY' && (
          <div id="pf-otc">
            {filteredPharmacyHero.length === 0 && filteredPharmacyBrands.length === 0 ? (
              <div className="pf-empty">
                <p>No products match. Try another name or clear the filters.</p>
                <button
                  type="button"
                  className="rx-doc-btn"
                  onClick={() => setSearchQuery('')}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <>
                {filteredPharmacyHero.length > 0 && (
                  <div className="pf-group">
                    <div className="pf-gh is-hero">
                      <div>
                        <span className="mono pf-gh-kicker">HERO BRAND · PHARMACY</span>
                        <h3 className="pf-gh-title">CovaCare</h3>
                      </div>
                      <div className="pf-gh-meta mono">
                        <span>{filteredPharmacyHero.length} PRODUCTS</span>
                        <span>EXCLUSIVE TO PHARMACIES</span>
                      </div>
                    </div>

                    <div className="pf-grid">
                      {filteredPharmacyHero.map((item) => renderProductCard(item))}
                    </div>
                  </div>
                )}

                {filteredPharmacyBrands.length > 0 && (
                  <div className="pf-group">
                    <div className="pf-gh">
                      <div>
                        <span className="mono pf-gh-kicker">STANDALONE BRANDS · PHARMACY</span>
                        <h3 className="pf-gh-title">Pharmacy brands</h3>
                      </div>
                      <div className="pf-gh-meta mono">
                        <span>{filteredPharmacyBrands.length} PRODUCTS</span>
                        <span>EXCLUSIVE TO PHARMACIES</span>
                      </div>
                    </div>

                    <div className="pf-grid">
                      {filteredPharmacyBrands.map((item) => renderProductCard(item))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* GROCERY TAB */}
        {activeTab === 'GROCERY' && (
          <div id="pf-grocery">
            {filteredGrocery.length === 0 ? (
              <div className="pf-empty">
                <p>No products match. Try another name or clear the filters.</p>
                <button
                  type="button"
                  className="rx-doc-btn"
                  onClick={() => setSearchQuery('')}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="pf-group">
                <div className="pf-gh is-hero">
                  <div>
                    <span className="mono pf-gh-kicker">HERO BRAND · GROCERY</span>
                    <h3 className="pf-gh-title">Valifen</h3>
                  </div>
                  <div className="pf-gh-meta mono">
                    <span>{filteredGrocery.length} PRODUCTS</span>
                    <span>RETAIL &amp; GROCERY NETWORK</span>
                  </div>
                </div>

                <div className="pf-grid">
                  {filteredGrocery.map((item) => renderProductCard(item, true))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* PRESCRIPTION TAB */}
        {activeTab === 'PRESCRIPTION' && (
          <div id="pf-rx">
            <div className="pf-rx-banner">
              <span className="pf-rx-badge mono">Rx</span>
              <p>
                For pharmacists and healthcare professionals. Prescription medicines are supplied on
                prescription only.
              </p>
            </div>

            {filteredRx.length === 0 ? (
              <div className="pf-empty">
                <p>No prescription therapies match. Try another name or clear the filters.</p>
                <button
                  type="button"
                  className="rx-doc-btn"
                  onClick={() => setSearchQuery('')}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="rx-table">
                <div className="rx-head-row">
                  <span>PRODUCT</span>
                  <span>ACTIVE INGREDIENT</span>
                  <span>STRENGTH</span>
                  <span>FORM</span>
                  <span />
                </div>

                {filteredRx.map((rx) => {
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
                                  showToast(
                                    `PRODUCT INFORMATION (${rx.product.toUpperCase()}) REQUESTED`
                                  )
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
            )}
          </div>
        )}

        <div className="pf-foot">
          <div className="trade-copy">
            <span className="mono" style={{ color: 'var(--color-muted-navy)' }}>
              TRADE ORDERS
            </span>
            <button type="button" onClick={() => copyValue('supply@covalispharma.com')}>
              supply@covalispharma.com
            </button>
          </div>
          <span className="mono pf-disclaimer">
            ALWAYS READ THE LABEL AND FOLLOW THE DIRECTIONS FOR USE
          </span>
        </div>
      </section>

      {/* SECTION 4: FAQS (PRODUCTS DEFAULT) */}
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
    </div>
  );
}
