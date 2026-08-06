import { useState, useEffect } from 'react'
import portraitImage from '@/imports/IMG_9711.jpg'
import galleryImageOne from '@/imports/IMG_3253.JPG'
import galleryImageTwo from '@/imports/IMG_3254.JPG'
import galleryImageThree from '@/imports/IMG_3255.JPG'
import galleryImageFour from '@/imports/5411230D-8195-4D95-B233-42ECB67FA8A1.JPG'
import galleryImageFive from '@/imports/DD8F4BEA-EE30-4B17-B00E-63A93FE5C702.JPG'
import aboutImage from '@/imports/certificates/P1110722.JPG'
import certificateHeroImage from '@/imports/certificates/P1110722.JPG'
import lashCertImage from '@/imports/certificates/lash-extension-certification.png'
import barbicideCertImage from '@/imports/certificates/barbicide-certification.png'
import shearHavenCertImage from '@/imports/certificates/shear-haven-training.png'
import logoMark from '@/imports/tbc-logo-mark.png'
import logoMarkCream from '@/imports/tbc-logo-mark-cream.png'

type Page =
  | 'home'
  | 'about'
  | 'services-lash'
  | 'services-facial'
  | 'services-aftercare'
  | 'services-policies'
  | 'booking'
  | 'reviews'
  | 'certificates'
  | 'contact'

const C = {
  cream:     '#FBF6F0',
  card:      '#F4F1EB',
  espresso:  '#2D2722',
  terra:     '#C8B59D',
  gold:      '#D8C1A6',
  muted:     '#8F847A',
  lightText: '#E8DDD2',
  border:    'rgba(45,39,34,0.12)',
  darkBg:    '#ECE8E4',
}

const ANNOUNCEMENTS = [
  'Now booking — limited spots available',
  'Lash aftercare kits available — ask at your next appointment'
]

const HOME_GALLERY = [
  { src: galleryImageOne, alt: 'A close-up view of a beautifully finished lash set', title: 'Signature Lashes', subtitle: 'Soft, polished, and full of definition' },
  { src: galleryImageTwo, alt: 'Angelina Talau-Brown preparing a client for a facial treatment', title: 'Calm Studio Experience', subtitle: 'A warm, considered environment from start to finish' },
  { src: galleryImageThree, alt: 'Luxury skincare and beauty products arranged for a facial treatment', title: 'Tailored Treatments', subtitle: 'Products and care chosen with your skin in mind' },
  { src: galleryImageFour, alt: 'A refined salon setting with thoughtful finishing details', title: 'Thoughtful Detail', subtitle: 'Every touchpoint is designed to feel elevated' },
  { src: galleryImageFive, alt: 'A client enjoying a premium lash appointment in a relaxed studio', title: 'Comfort First', subtitle: 'Professional care in a welcoming, restorative setting' },
]

export default function App() {
  const [page, setPage]               = useState<Page>('home')
  const [annIdx, setAnnIdx]           = useState(0)
  // Removed email signup popup state (no popup on any page)
  const [servOpen, setServOpen]       = useState(false)
  const [mobileOpen, setMobileOpen]   = useState(false)

  useEffect(() => {
    const t = setInterval(() => setAnnIdx(i => (i + 1) % ANNOUNCEMENTS.length), 4500)
    return () => clearInterval(t)
  }, [])

  // Popup removed: no effect needed

  const go = (p: Page) => {
    setPage(p)
    setServOpen(false)
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", backgroundColor: C.cream, color: C.espresso, minHeight: '100vh' }}>
      {/* Email popup removed site-wide */}

      {/* ── Announcement Bar ── */}
      <div style={{ backgroundColor: C.darkBg, color: C.espresso, textAlign: 'center', padding: '0.6rem 1rem', fontSize: '0.76rem', letterSpacing: '0.1em' }}>
        <span key={annIdx} className="anim-fade-in" style={{ display: 'inline-block' }}>
          {ANNOUNCEMENTS[annIdx]}
        </span>
      </div>

      {/* ── Sticky Header ── */}
      <header style={{ position: 'sticky', top: 0, zIndex: 100, backgroundColor: C.cream, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 66 }}>
          {/* Logo */}
          <button onClick={() => go('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', flexShrink: 0, display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <img src={logoMark} alt="" aria-hidden="true" style={{ height: 34, width: 'auto', display: 'block' }} />
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.25rem', color: C.espresso, lineHeight: 1.1 }}>
              Talau
              <span style={{ display: 'block', fontSize: '0.5rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: C.muted, fontFamily: "'Outfit', sans-serif", fontWeight: 400, marginTop: 1 }}>
                Beauty Collective
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
            <NL label="About" active={page === 'about'} onClick={() => go('about')} />
            <div style={{ position: 'relative' }} onMouseEnter={() => setServOpen(true)} onMouseLeave={() => setServOpen(false)}>
              <NL label="Services" active={page.startsWith('services')} onClick={() => {}} dropdown />
              {servOpen && (
                <div style={{ position: 'absolute', top: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)', backgroundColor: C.cream, border: `1px solid ${C.border}`, minWidth: 220, boxShadow: '0 12px 40px rgba(28,20,18,0.1)', animation: 'fadeSlideIn 0.2s ease' }}>
                  {SERV_ITEMS.map(({ label, p }) => (
                    <button key={p} onClick={() => go(p)} style={dropdownItemStyle} onMouseEnter={e => (e.currentTarget.style.backgroundColor = C.card)} onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <NL label="Booking" active={page === 'booking'} onClick={() => go('booking')} />
            <NL label="Reviews" active={page === 'reviews'} onClick={() => go('reviews')} />
            <NL label="Certificates" active={page === 'certificates'} onClick={() => go('certificates')} />
            <NL label="Contact" active={page === 'contact'} onClick={() => go('contact')} />
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
            <button onClick={() => go('booking')} style={primaryBtn}>Book Now</button>
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(o => !o)}
              style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', flexDirection: 'column', gap: 5, padding: '4px 0' }}
              aria-label="Menu"
            >
              {[0, 1, 2].map(i => <span key={i} style={{ display: 'block', width: 22, height: 1.5, backgroundColor: C.espresso }} />)}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{ borderTop: `1px solid ${C.border}`, backgroundColor: C.cream, padding: '0.5rem 2rem 1.25rem' }}>
            {[{ label: 'About', p: 'about' as Page }, ...SERV_ITEMS, { label: 'Booking', p: 'booking' as Page }, { label: 'Reviews', p: 'reviews' as Page }, { label: 'Certificates', p: 'certificates' as Page }, { label: 'Contact', p: 'contact' as Page }].map(({ label, p }) => (
              <button key={p} onClick={() => go(p)} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '0.75rem 0', background: 'none', border: 'none', borderBottom: `1px solid ${C.border}`, fontSize: '0.88rem', color: C.espresso, cursor: 'pointer', fontFamily: "'Outfit', sans-serif" }}>
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ── Page Content ── */}
      <main>
        {page === 'home'              && <HomePage go={go} />}
        {page === 'about'             && <AboutPage go={go} />}
        {page === 'services-lash'     && <LashPage go={go} />}
        {page === 'services-facial'   && <FacialPage go={go} />}
        {page === 'services-aftercare'&& <AftercareRetentionPage go={go} />}
        {page === 'services-policies' && <PoliciesPage />}
        {page === 'booking'           && <BookingPage />}
        {page === 'reviews'           && <ReviewsPage />}
        {page === 'certificates'      && <CertificatesPage />}
        {page === 'contact'           && <ContactPage />}
      </main>

      <SiteFooter go={go} />
    </div>
  )
}

/* ─────────────────────────── NAV HELPERS ─────────────────────────── */

const SERV_ITEMS = [
  { label: 'Lash Extensions', p: 'services-lash' as Page },
  { label: 'Facial Treatments', p: 'services-facial' as Page },
  { label: 'Lash Aftercare & Retention', p: 'services-aftercare' as Page },
  { label: 'Policies', p: 'services-policies' as Page },
]

function NL({ label, active, onClick, dropdown }: { label: string; active: boolean; onClick: () => void; dropdown?: boolean }) {
  return (
    <button onClick={onClick} style={{ background: 'none', border: 'none', borderBottom: active ? `1px solid ${C.terra}` : '1px solid transparent', fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: active ? C.terra : C.espresso, cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 500, paddingBottom: 2, transition: 'color 0.2s' }}>
      {label}{dropdown ? ' ▾' : ''}
    </button>
  )
}

const dropdownItemStyle: React.CSSProperties = {
  display: 'block', width: '100%', textAlign: 'left', padding: '0.65rem 1.25rem', background: 'transparent', border: 'none',
  fontSize: '0.84rem', color: C.espresso, cursor: 'pointer', fontFamily: "'Outfit', sans-serif", transition: 'background 0.15s',
}

/* ─────────────────────────── SHARED STYLES ─────────────────────────── */

const primaryBtn: React.CSSProperties = {
  backgroundColor: C.terra, color: C.lightText, border: 'none',
  padding: '0.65rem 1.6rem', fontSize: '0.76rem', letterSpacing: '0.14em',
  textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 600,
}

const outlineBtn: React.CSSProperties = {
  backgroundColor: 'transparent', color: C.espresso, border: `1px solid rgba(45,39,34,0.12)`,
  padding: '0.65rem 1.6rem', fontSize: '0.76rem', letterSpacing: '0.14em',
  textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 500,
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: '0.65rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: C.gold, marginBottom: '1rem', fontWeight: 500 }}>{children}</div>
}

function SectionHeading({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15, color: light ? C.lightText : C.espresso }}>{children}</h2>
}

const pageWrap: React.CSSProperties = { maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }

/* ─────────────────────────── HOME PAGE ─────────────────────────── */

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <HeroSection go={go} />
      <LoyaltySection />
      <CTABanner go={go} />
      <MissionSection go={go} />
      <StudioGallery />
      <CertPreview go={go} />
      <ReviewsPreview go={go} />
    </>
  )
}

function StudioGallery() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)

  const goTo = (index: number) => {
    setActiveIndex((index + HOME_GALLERY.length) % HOME_GALLERY.length)
  }

  const handleTouchStart = (clientX: number) => setTouchStart(clientX)
  const handleTouchEnd = (clientX: number) => {
    if (touchStart === null) return
    const delta = clientX - touchStart
    if (delta > 50) {
      goTo(activeIndex - 1)
    } else if (delta < -50) {
      goTo(activeIndex + 1)
    }
    setTouchStart(null)
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        goTo(activeIndex + 1)
      }
      if (event.key === 'ArrowLeft') {
        goTo(activeIndex - 1)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex])

  const current = HOME_GALLERY[activeIndex]

  return (
    <section style={{ padding: 'clamp(4rem,8vw,7rem) 0', backgroundColor: C.cream }}>
      <div style={{ ...pageWrap }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
          <div>
            <SectionLabel>Studio Moments</SectionLabel>
            <SectionHeading>Explore the experience</SectionHeading>
          </div>
          <div style={{ fontSize: '0.82rem', color: C.muted }}>Swipe, click, or use the arrows to browse</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: '1.25rem', alignItems: 'stretch' }} className="mission-grid">
          <div
            style={{ position: 'relative', backgroundColor: C.card, border: `1px solid ${C.border}`, overflow: 'hidden', minHeight: 420 }}
            aria-roledescription="carousel"
            aria-label="Studio gallery"
            tabIndex={0}
            onTouchStart={(e) => handleTouchStart(e.touches[0].clientX)}
            onTouchEnd={(e) => handleTouchEnd(e.changedTouches[0].clientX)}
          >
            <img src={current.src} alt={current.alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.35s ease' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(45,39,34,0.08) 0%, transparent 42%)' }} />
            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem', backgroundColor: 'rgba(249,245,238,0.92)', padding: '1rem 1.1rem', maxWidth: 340 }}>
              <div style={{ fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.35rem' }}>{current.title}</div>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.05rem', color: C.espresso, marginBottom: '0.25rem' }}>{current.subtitle}</div>
            </div>
            <button onClick={() => goTo(activeIndex - 1)} aria-label="View previous image" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', backgroundColor: 'rgba(249,245,238,0.9)', border: 'none', width: 42, height: 42, cursor: 'pointer', color: C.espresso, fontSize: '1rem' }}>
              ←
            </button>
            <button onClick={() => goTo(activeIndex + 1)} aria-label="View next image" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', backgroundColor: 'rgba(249,245,238,0.9)', border: 'none', width: 42, height: 42, cursor: 'pointer', color: C.espresso, fontSize: '1rem' }}>
              →
            </button>
          </div>

          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {HOME_GALLERY.map((item, index) => (
              <button key={item.title} onClick={() => setActiveIndex(index)} style={{ textAlign: 'left', border: index === activeIndex ? `1px solid ${C.terra}` : `1px solid ${C.border}`, backgroundColor: index === activeIndex ? `${C.terra}12` : C.card, padding: '0.9rem 1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <img src={item.src} alt="" aria-hidden="true" loading="lazy" style={{ width: 72, height: 72, objectFit: 'cover', flexShrink: 0 }} />
                <div>
                  <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '0.95rem', color: C.espresso, marginBottom: '0.2rem' }}>{item.title}</div>
                  <div style={{ fontSize: '0.72rem', color: C.muted, lineHeight: 1.5 }}>{item.subtitle}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* Hero */
function HeroSection({ go }: { go: (p: Page) => void }) {
  return (
    <section className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '88vh' }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'clamp(3rem,7vw,6rem) clamp(2rem,5vw,5rem) clamp(3rem,7vw,6rem) clamp(2rem,6vw,6rem)' }}>
        <SectionLabel>Auckland, New Zealand</SectionLabel>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(2.6rem,5vw,4.4rem)', lineHeight: 1.08, marginBottom: '1.4rem' }}>
          Lashes<br /><em style={{ color: C.terra }}>crafted</em><br />with care.
        </h1>
        <p style={{ fontSize: '1rem', color: C.muted, lineHeight: 1.8, maxWidth: 380, marginBottom: '2.25rem' }}>
          Premium lashes personalised to you. Talau Beauty Collective brings certified expertise and genuine warmth to every appointment.
        </p>
        <div style={{ display: 'flex', gap: '0.875rem', flexWrap: 'wrap' }}>
          <button onClick={() => go('booking')} style={primaryBtn}>Book Now</button>
          <button onClick={() => go('services-lash')} style={outlineBtn}>Our Services</button>
        </div>
        <div className="stats-row" style={{ display: 'flex', gap: '2.5rem', marginTop: '3.5rem' }}>
          {[['200+', 'Happy Clients'], ['3+', 'Years Experience'], ['100%', 'Certified']].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.9rem', color: C.terra }}>{n}</div>
              <div style={{ fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: C.muted, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-img" style={{ position: 'relative', backgroundColor: C.card, minHeight: 480, overflow: 'hidden' }}>
        <img src={galleryImageFive} alt="Close up of beautifully applied lash extensions in a calm studio setting" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 55%, rgba(45,39,34,0.08))' }} />
        <div style={{ position: 'absolute', bottom: '2.5rem', left: '2rem', backgroundColor: C.cream, padding: '1rem 1.4rem', borderLeft: `3px solid ${C.gold}` }}>
          <div style={{ fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.muted, marginBottom: 4 }}>New clients</div>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.05rem' }}>15% off your first visit</div>
        </div>
      </div>
    </section>
  )
}

/* Loyalty */
function LoyaltySection() {
  const [stamped, setStamped] = useState(3)
  return (
    <section style={{ padding: 'clamp(4rem,8vw,7rem) 0', backgroundColor: C.cream }}>
      <div style={{ ...pageWrap }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="mission-grid">
          <div>
            <SectionLabel>Loyalty Rewards</SectionLabel>
            <SectionHeading>Book 5, get your<br /><em style={{ color: C.terra }}>6th free</em></SectionHeading>
            <p style={{ color: C.muted, lineHeight: 1.8, marginTop: '1.25rem', marginBottom: '2rem', fontSize: '0.95rem' }}>
              Every appointment brings you closer to a complimentary treatment. Our digital loyalty card is tracked automatically — just keep booking and we'll take care of the rest.
            </p>
                  <button onClick={() => {}} style={outlineBtn}>Learn More</button>
                </div>
          <div style={{ backgroundColor: C.card, padding: '2.5rem', border: `1px solid ${C.border}` }}>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: C.muted, marginBottom: '0.75rem' }}>Your Progress</div>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.35rem', marginBottom: '1.75rem' }}>Talau Loyalty Card</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '0.6rem', marginBottom: '1.5rem' }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <button key={i} onClick={() => setStamped(i < stamped ? i : i + 1)} style={{ aspectRatio: '1', border: `1.5px solid ${i < stamped ? C.terra : C.border}`, backgroundColor: i < stamped ? `${C.terra}15` : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.25s', borderRadius: 1 }}>
                  {i < stamped ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17L4 12" stroke={C.terra} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : i === 5 ? (
                    <span style={{ fontSize: '0.55rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: C.gold, textAlign: 'center', lineHeight: 1.3 }}>Free!</span>
                  ) : (
                    <span style={{ fontSize: '0.85rem', color: C.muted }}>{i + 1}</span>
                  )}
                </button>
              ))}
            </div>
            <div style={{ fontSize: '0.8rem', color: C.muted, lineHeight: 1.6 }}>
              {stamped < 5 ? `${5 - stamped} more appointment${5 - stamped > 1 ? 's' : ''} until your free treatment` : stamped === 5 ? 'One more and your free treatment is waiting!' : '🎉 Congratulations! Your free treatment is redeemed.'}
            </div>
            <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: `1px solid ${C.border}`, fontSize: '0.72rem', color: C.muted, letterSpacing: '0.05em' }}>
              Click stamps to preview · Tracked automatically per client
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* CTA Banner */
function CTABanner({ go }: { go: (p: Page) => void }) {
  return (
    <div style={{ backgroundColor: C.card, padding: 'clamp(2.5rem,5vw,4rem) 2rem', textAlign: 'center', border: `1px solid ${C.border}` }}>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(1.5rem,3vw,2.2rem)', color: C.espresso, marginBottom: '1.25rem', lineHeight: 1.2 }}>
        Ready for your next appointment?
      </div>
      <button onClick={() => go('booking')} style={{ backgroundColor: C.terra, color: C.lightText, border: 'none', padding: '0.85rem 2.5rem', fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>
        Book Now
      </button>
    </div>
  )
}

/* Mission */
function MissionSection({ go }: { go: (p: Page) => void }) {
  return (
    <section style={{ padding: 'clamp(4rem,8vw,7rem) 0', backgroundColor: C.darkBg }}>
      <div style={{ ...pageWrap }}>
        <div className="mission-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <img src={galleryImageFour} alt="Luxury skincare and beauty products arranged in a polished studio setting" style={{ width: '100%', display: 'block', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', bottom: '-1.5rem', right: '-1.5rem', backgroundColor: C.cream, padding: '1.5rem', maxWidth: 200, borderLeft: `3px solid ${C.gold}` }}>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.05rem', color: C.espresso, lineHeight: 1.3 }}>Your comfort is our priority</div>
            </div>
          </div>
          <div>
            <SectionLabel>Our Story</SectionLabel>
            <SectionHeading>Where skill meets<br /><em>soul.</em></SectionHeading>
            <div style={{ width: 48, height: 1, backgroundColor: C.gold, margin: '1.5rem 0' }} />
            <p style={{ color: C.muted, lineHeight: 1.85, fontSize: '0.95rem', marginBottom: '1.25rem' }}>
              Talau Beauty Collective was born from a belief that every client deserves to feel genuinely seen and cared for. Founded by Talau Beauty Collective, the studio blends technical excellence with a warm, unhurried approach — no rush, no compromise.
            </p>
            <p style={{ color: C.muted, lineHeight: 1.85, fontSize: '0.95rem', marginBottom: '2rem' }}>
              From classic lash sets to transformative facials, every treatment is tailored to your natural features and lifestyle. We hold our certifications not just as credentials, but as a commitment to your safety and trust.
            </p>
            <button onClick={() => go('about')} style={{ ...outlineBtn, color: C.espresso, borderColor: C.border }}>
              Read Our Story
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* Certificates Preview */
function CertPreview({ go }: { go: (p: Page) => void }) {
  return (
    <section style={{ backgroundColor: C.card, padding: 'clamp(4rem,8vw,6rem) 0' }}>
      <div style={{ ...pageWrap, textAlign: 'center' }}>
        <SectionLabel>Trust & Safety</SectionLabel>
        <SectionHeading>Certified &amp; insured</SectionHeading>
        <p style={{ color: C.muted, maxWidth: 540, margin: '1rem auto 2.5rem', lineHeight: 1.8, fontSize: '0.95rem' }}>
          All treatments are performed by a fully certified technician. Our qualifications, hygiene certifications, and insurance credentials are available for your peace of mind.
        </p>
        <div className="cert-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem', marginBottom: '2.5rem', maxWidth: 700, margin: '0 auto 2.5rem' }}>
          {[['🎓', 'Lash Extension Certified', '1:1 Course — @tiaresbeauty, 2023'], ['💉', 'Barbicide Certified', 'Hygiene & infection control'], ['🤝', 'Domestic Violence Aware', 'Shear Haven Training']].map(([icon, title, sub]) => (
            <div key={title as string} style={{ backgroundColor: C.cream, padding: '1.5rem 1rem', border: `1px solid ${C.border}`, textAlign: 'center' }}>
              <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{icon}</div>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '0.95rem', marginBottom: '0.4rem' }}>{title}</div>
              <div style={{ fontSize: '0.72rem', color: C.muted, lineHeight: 1.5 }}>{sub}</div>
            </div>
          ))}
        </div>
        <button onClick={() => go('certificates')} style={outlineBtn}>View Certificates</button>
      </div>
    </section>
  )
}

/* Reviews Preview */
function ReviewsPreview({ go }: { go: (p: Page) => void }) {
  return (
    <section style={{ padding: 'clamp(4rem,8vw,7rem) 0', backgroundColor: C.cream }}>
      <div style={{ ...pageWrap }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div>
            <SectionLabel>What Clients Say</SectionLabel>
            <SectionHeading>Reviews</SectionHeading>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {'★★★★★'.split('').map((s, i) => <span key={i} style={{ color: C.gold, fontSize: '1.1rem' }}>{s}</span>)}
            <span style={{ marginLeft: '0.5rem', fontSize: '0.82rem', color: C.muted }}>5.0 average</span>
          </div>
        </div>
        <div className="cert-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
          {REVIEWS.slice(0, 3).map(r => <ReviewCard key={r.name} r={r} />)}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <button onClick={() => go('reviews')} style={outlineBtn}>All Reviews</button>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── ABOUT PAGE ─────────────────────────── */

function AboutPage({ go }: { go: (p: Page) => void }) {
  return (
    <div>
      <PageHero title="About Talau" sub="The story behind the studio" img="src/imports/photo_2026-08-06_21-18-25.jpg" />
      <section style={{ padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={{ ...pageWrap }}>
          <div className="mission-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>
            <div>
              <SectionLabel>Our Founder</SectionLabel>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(1.8rem,3vw,2.6rem)', marginBottom: '1.5rem', lineHeight: 1.15 }}>Angelina - Lash Beauty Collective Founder</h2>
              <p style={{ color: C.muted, lineHeight: 1.85, marginBottom: '1.25rem' }}>
                Angelina built Talau Beauty Collective from a passion for precision and a love for people. With formal certification in lash extension artistry and a commitment to continuous learning, she brings both technical skill and genuine warmth to every appointment.
              </p>
              <p style={{ color: C.muted, lineHeight: 1.85, marginBottom: '1.25rem' }}>
                Growing up she understood that beauty services are about more than aesthetics — they're about trust, safety, and making someone feel truly cared for. That philosophy shapes everything at Talau: the products we use, the time we take, and the clients we serve.
              </p>
              <p style={{ color: C.muted, lineHeight: 1.85, marginBottom: '2.5rem' }}>
                Talau is also committed to creating a safe, inclusive space. We hold Shear Haven domestic violence awareness training and strive to be a salon where every client feels genuinely welcome.
              </p>
              <button onClick={() => go('booking')} style={primaryBtn}>Book with Angelina</button>
            </div>
            <div style={{ width: '100%', maxWidth: 460, aspectRatio: '3 / 4', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 24px 50px rgba(28,20,18,0.08)', margin: '0 auto' }}>
              <img src={aboutImage} alt="Certificate portrait" style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center', display: 'block', backgroundColor: C.card }} />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────── LASH SERVICES ─────────────────────────── */

function LashPage({ go }: { go: (p: Page) => void }) {
  return (
    <div>
      <PageHero title="Lash Extensions" sub="Fuller, longer, beautifully natural" img="https://images.unsplash.com/photo-1612864271882-5107e9e3b0ce?w=1400&h=600&fit=crop&auto=format" />
      <section style={{ padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={{ ...pageWrap }}>
          <div className="mission-grid" style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: '2rem', alignItems: 'stretch', marginBottom: '3rem' }}>
            <div style={{ backgroundColor: C.card, padding: 'clamp(1.5rem,3vw,2rem)', border: `1px solid ${C.border}`, boxShadow: '0 20px 45px rgba(28,20,18,0.04)' }}>
              <SectionLabel>Services & Pricing</SectionLabel>
              <SectionHeading>Current Fresha menu</SectionHeading>
              <p style={{ color: C.muted, maxWidth: 620, lineHeight: 1.8, marginTop: '1rem' }}>
                Every set is customised to your eye shape, desired finish, and comfort level. This menu reflects the current services and pricing available through Fresha.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
                {['Premium materials', 'Patch tests on request', 'NZ$30 booking deposit'].map(item => (
                  <span key={item} style={{ padding: '0.45rem 0.8rem', border: `1px solid ${C.border}`, backgroundColor: C.cream, fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ background: 'linear-gradient(135deg, rgba(248,241,232,0.95), rgba(255,255,255,0.95))', padding: 'clamp(1.5rem,3vw,2rem)', border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.6rem' }}>Booking Note</div>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.25rem', marginBottom: '0.8rem' }}>A calm, polished experience from start to finish</div>
              <p style={{ color: C.muted, lineHeight: 1.8, fontSize: '0.9rem' }}>
                Please arrive with clean, makeup-free lashes and allow a little extra time if you are trying a new style or needing a removal before a fresh set.
              </p>
              <button onClick={() => go('booking')} style={{ ...primaryBtn, marginTop: '1.25rem' }}>Book an Appointment</button>
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <SectionLabel>Featured Services</SectionLabel>
            <SectionHeading>Choose your ideal finish</SectionHeading>
          </div>
          <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '2rem' }}>
            {LASH_SERVICES.map(s => <ServiceCard key={s.name} s={s} go={go} />)}
          </div>
          <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {[
              ['Patch tests', 'Available on request for sensitive eyes or first-time clients.'],
              ['Retention', 'Infills every 2–3 weeks keep your set looking fresh and full.'],
              ['Aftercare', 'Simple aftercare advice helps your lash set last longer and stay healthy.'],
            ].map(([title, body]) => (
              <div key={title} style={{ backgroundColor: C.card, padding: '1.2rem', border: `1px solid ${C.border}` }}>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1rem', marginBottom: '0.45rem' }}>{title}</div>
                <div style={{ fontSize: '0.8rem', color: C.muted, lineHeight: 1.7 }}>{body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────── FACIAL SERVICES ─────────────────────────── */

function FacialPage({ go }: { go: (p: Page) => void }) {
  return (
    <div>
      <PageHero title="Facial Treatments" sub="Glowing skin, inside and out" img="https://images.unsplash.com/photo-1761718210055-e83ca7e2c9ad?w=1400&h=600&fit=crop&auto=format" />
      <section style={{ padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={{ ...pageWrap }}>
          <SectionLabel>Services & Pricing</SectionLabel>
          <SectionHeading>Facial Treatment Menu</SectionHeading>
          <p style={{ color: C.muted, maxWidth: 560, lineHeight: 1.8, marginTop: '1rem', marginBottom: '3rem' }}>Each facial is customised to your skin type and concerns. Products are carefully selected for sensitivity and efficacy.</p>
          <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '3rem' }}>
            {FACIAL_SERVICES.map(s => <ServiceCard key={s.name} s={s} go={go} />)}
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────── AFTERCARE & RETENTION ─────────────────────────── */

function AftercareRetentionPage({ go }: { go: (p: Page) => void }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  return (
    <div>
      <PageHero title="Lash Aftercare & Retention" sub="Keep your lashes looking their best" img="https://images.unsplash.com/photo-1588683301867-c442a9ed1389?w=1400&h=600&fit=crop&auto=format" />
      <section style={{ padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={{ ...pageWrap }}>
          <div className="mission-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div>
              <SectionLabel>Care Instructions</SectionLabel>
              <SectionHeading>Aftercare Guide</SectionHeading>
              <div style={{ marginTop: '2rem' }}>
                {AFTERCARE.map(({ icon, title, body }) => (
                  <div key={title} style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '1.4rem', flexShrink: 0, marginTop: 2 }}>{icon}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.3rem' }}>{title}</div>
                      <div style={{ color: C.muted, fontSize: '0.87rem', lineHeight: 1.7 }}>{body}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ backgroundColor: C.card, padding: '1.5rem', border: `1px solid ${C.border}`, marginTop: '2rem' }}>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.1rem', marginBottom: '0.75rem' }}>Lash Aftercare Kit</div>
                <p style={{ fontSize: '0.87rem', color: C.muted, lineHeight: 1.7, marginBottom: '1rem' }}>Everything you need: lash cleanser, a spoolie brush, and a quick-reference aftercare card. Available for purchase at your appointment or online.</p>
                <button onClick={() => go('contact')} style={primaryBtn}>Enquire to Purchase</button>
              </div>
            </div>
            <div>
              <SectionLabel>Frequently Asked</SectionLabel>
              <SectionHeading>FAQs</SectionHeading>
              <div style={{ marginTop: '2rem' }}>
                {FAQS.map((faq, i) => (
                  <div key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', padding: '1rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontSize: '0.9rem', fontWeight: 500, color: C.espresso }}>
                      {faq.q}
                      <span style={{ fontSize: '1.2rem', color: C.terra, flexShrink: 0, marginLeft: '1rem' }}>{openFaq === i ? '−' : '+'}</span>
                    </button>
                    {openFaq === i && (
                      <div style={{ color: C.muted, fontSize: '0.87rem', lineHeight: 1.75, paddingBottom: '1rem', animation: 'fadeSlideIn 0.2s ease' }}>
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────── POLICIES ─────────────────────────── */

function PoliciesPage() {
  return (
    <div>
      <PageHero title="Policies" sub="Transparency builds trust" img="https://images.unsplash.com/photo-1773565744218-d8d11de58362?w=1400&h=600&fit=crop&auto=format" />
      <section style={{ padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={{ ...pageWrap, maxWidth: 780 }}>
          {POLICIES.map(({ title, body }) => (
            <div key={title} style={{ marginBottom: '2.5rem', paddingBottom: '2.5rem', borderBottom: `1px solid ${C.border}` }}>
              <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.3rem', marginBottom: '0.875rem' }}>{title}</h3>
              <p style={{ color: C.muted, lineHeight: 1.85, fontSize: '0.92rem' }}>{body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────── BOOKING ─────────────────────────── */

function BookingPage() {
  return (
    <div>
      <PageHero title="Booking" sub="Reserve your appointment" img="https://images.unsplash.com/photo-1750967785153-ac30b4eb9ac6?w=1400&h=600&fit=crop&auto=format" />
      <section style={{ padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={{ ...pageWrap, maxWidth: 780, textAlign: 'center' }}>
          <SectionLabel>Step 1</SectionLabel>
          <SectionHeading>Choose a time</SectionHeading>
          <p style={{ color: C.muted, maxWidth: 500, margin: '1rem auto 2.5rem', lineHeight: 1.8 }}>
            Appointments are available Tuesday–Saturday. A $30 deposit is required to secure your booking.
          </p>
          <div style={{ backgroundColor: C.card, padding: 'clamp(2rem,5vw,4rem)', border: `1px solid ${C.border}`, marginBottom: '2.5rem' }}>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.3rem', marginBottom: '1rem' }}>Online Booking</div>
            <p style={{ color: C.muted, fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.75rem' }}>
              Click below to open the live booking calendar. Select your service, preferred date, and time — a confirmation will be sent by email with your deposit instructions.
            </p>
            <a href="https://www.fresha.com/a/talau-beauty-collective-auckland-10-jolson-road-ge8ux1qh" style={{ display: 'inline-block', backgroundColor: C.terra, color: C.lightText, padding: '0.875rem 2.5rem', fontSize: '0.8rem', letterSpacing: '0.14em', textTransform: 'uppercase', textDecoration: 'none', fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>
              Request an Appointment →
            </a>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', textAlign: 'left' }}>
            {[['Tue – Fri', '10:00 am – 6:00 pm'], ['Saturday', '9:00 am – 4:00 pm'], ['Sun & Mon', 'Closed']].map(([d, h]) => (
              <div key={d} style={{ backgroundColor: C.card, padding: '1.25rem', border: `1px solid ${C.border}` }}>
                <div style={{ fontWeight: 600, fontSize: '0.82rem', marginBottom: '0.3rem' }}>{d}</div>
                <div style={{ color: C.muted, fontSize: '0.82rem' }}>{h}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────── REVIEWS ─────────────────────────── */

function ReviewsPage() {
  const [filter, setFilter] = useState<'all' | 'lash' | 'facials'>('all')
  const shown = filter === 'all' ? REVIEWS : REVIEWS.filter(r => r.type === filter)
  return (
    <div>
      <PageHero title="Client Reviews" sub="Real experiences, real results" img="https://images.unsplash.com/photo-1761475011451-8ba8cb188699?w=1400&h=600&fit=crop&auto=format" />
      <section style={{ padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={{ ...pageWrap }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {'★★★★★'.split('').map((s, i) => <span key={i} style={{ color: C.gold, fontSize: '1.3rem' }}>{s}</span>)}
              <span style={{ color: C.muted, fontSize: '0.85rem' }}>5.0 · {REVIEWS.length} reviews</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {(['all', 'lash', 'facials'] as const).map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{ background: filter === f ? C.terra : 'transparent', color: filter === f ? C.lightText : C.espresso, border: `1px solid ${filter === f ? C.terra : C.border}`, padding: '0.4rem 0.9rem', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", transition: 'all 0.2s' }}>
                  {f === 'all' ? 'All' : f === 'lash' ? 'Lash' : 'Facials'}
                </button>
              ))}
            </div>
          </div>
          <div className="cert-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
            {shown.map(r => <ReviewCard key={r.name} r={r} />)}
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────── CERTIFICATES ─────────────────────────── */

function CertificatesPage() {
  return (
    <div>
      <section style={{ padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={{ ...pageWrap }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem' }}>
            <div style={{ width: 'min(520px, 100%)', border: `1px solid ${C.border}`, backgroundColor: C.card, overflow: 'hidden' }}>
              <img src={certificateHeroImage} alt="Certificate image for Angelina Talau-Brown" style={{ width: '100%', height: 'auto', objectFit: 'contain', display: 'block' }} />
              <div style={{ padding: '1.5rem' }}>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.4rem' }}>Qualification Snapshot</div>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.6rem', marginBottom: '0.5rem' }}>Angelina Talau-Brown</div>
                <div style={{ fontSize: '0.95rem', color: C.muted, lineHeight: 1.8 }}>A visual introduction to the professional certificates and qualifications that underpin safe, skilled and client-focused beauty care.</div>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', maxWidth: 620, margin: '0 auto 3.5rem' }}>
            <SectionLabel>Certificates</SectionLabel>
            <SectionHeading>Professional qualifications you can trust</SectionHeading>
            <p style={{ color: C.muted, lineHeight: 1.8, marginTop: '1rem' }}>Angelina Talau-Brown is qualified in lash artistry, hygiene certification, and safety training. These credentials demonstrate her commitment to professional standards, client wellbeing, and careful, confident service.</p>
          </div>

          <div className="cert-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
            {/* Lash certification */}
            <div style={{ border: `1px solid ${C.border}`, backgroundColor: C.card, overflow: 'hidden' }}>
              <img src={lashCertImage} alt="Lash Extension Certification for Angelina Talau-Brown" style={{ width: '100%', height: 260, objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: '1.25rem 1.5rem' }}>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.4rem' }}>Lash Extension Certification</div>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.1rem', marginBottom: '0.35rem' }}>1:1 Lash Intro Course</div>
                <div style={{ fontSize: '0.82rem', color: C.muted }}>Issued by Tiare Beauty · 08 July 2023</div>
              </div>
            </div>

            {/* Barbicide certification */}
            <div style={{ border: `1px solid ${C.border}`, backgroundColor: C.card, overflow: 'hidden' }}>
              <img src={barbicideCertImage} alt="Barbicide certification for Angelina Talau-Brown" style={{ width: '100%', height: 260, objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: '1.25rem 1.5rem' }}>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.4rem' }}>Hygiene Certification</div>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.1rem', marginBottom: '0.35rem' }}>Barbicide Certification</div>
                <div style={{ fontSize: '0.82rem', color: C.muted }}>Infection prevention & hygiene standards</div>
              </div>
            </div>

            {/* Shear Haven certification */}
            <div style={{ border: `1px solid ${C.border}`, backgroundColor: C.card, overflow: 'hidden' }}>
              <img src={shearHavenCertImage} alt="Shear Haven training certificate for Angelina Talau-Brown" style={{ width: '100%', height: 260, objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: '1.25rem 1.5rem' }}>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.4rem' }}>Awareness Training</div>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.1rem', marginBottom: '0.35rem' }}>Domestic Violence Training</div>
                <div style={{ fontSize: '0.82rem', color: C.muted }}>Shear Haven Certified — creating a safe space for all clients</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────── CONTACT ─────────────────────────── */

function ContactPage() {
  const [sent, setSent] = useState(false)
  return (
    <div>
      <PageHero title="Get in Touch" sub="We'd love to hear from you" img="src/imports/Landscapetbc.png" />
      <section style={{ padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={{ ...pageWrap }}>
          <div className="mission-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
            <div>
              <SectionLabel>Contact Details</SectionLabel>
              <SectionHeading>Say hello</SectionHeading>
              <div style={{ marginTop: '2rem' }}>
                {[
                  ['📍', 'Location', 'Auckland, New Zealand'],
                  ['📧', 'Email', 'angtalaubrown@gmail.com'],
                  ['📸', 'Instagram', '@talaubeautycollective'],
                  ['📘', 'Facebook', 'Talau Beauty Collective'],
                  ['⏰', 'Hours', 'Tue–Fri 10am–6pm · Sat 9am–4pm'],
                ].map(([icon, label, val]) => (
                  <div key={label as string} style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '1.1rem', flexShrink: 0, marginTop: 1 }}>{icon}</span>
                    <div>
                      <div style={{ fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: C.muted, marginBottom: 2 }}>{label}</div>
                      <div style={{ fontSize: '0.9rem' }}>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '2rem', padding: '1.5rem', backgroundColor: C.card, border: `1px solid ${C.border}` }}>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.05rem', marginBottom: '0.5rem' }}>Social Media</div>
                <p style={{ fontSize: '0.85rem', color: C.muted, lineHeight: 1.7 }}>Follow us on Instagram for before & afters, availability updates, and aftercare tips.</p>
              </div>
            </div>
            <div>
              {sent ? (
                <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✉️</div>
                  <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.6rem', marginBottom: '0.75rem' }}>Message sent!</h3>
                  <p style={{ color: C.muted, lineHeight: 1.7 }}>We'll be in touch within 24–48 hours. Thank you for reaching out.</p>
                </div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setSent(true) }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <SectionLabel>Send a Message</SectionLabel>
                  {[['Name', 'text', 'Your full name'], ['Email', 'email', 'your@email.com'], ['Phone', 'tel', '+64 …']].map(([label, type, ph]) => (
                    <div key={label as string}>
                      <label style={{ display: 'block', fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: C.muted, marginBottom: '0.4rem' }}>{label}</label>
                      <input type={type as string} placeholder={ph as string} required style={{ width: '100%', padding: '0.85rem 1rem', border: `1px solid ${C.border}`, background: 'transparent', fontSize: '0.9rem', outline: 'none', fontFamily: "'Outfit', sans-serif", color: C.espresso }} />
                    </div>
                  ))}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: C.muted, marginBottom: '0.4rem' }}>Message</label>
                    <textarea placeholder="Tell us about the service you're interested in…" rows={5} style={{ width: '100%', padding: '0.85rem 1rem', border: `1px solid ${C.border}`, background: 'transparent', fontSize: '0.9rem', outline: 'none', fontFamily: "'Outfit', sans-serif", color: C.espresso, resize: 'vertical' }} />
                  </div>
                  <button type="submit" style={{ ...primaryBtn, textAlign: 'center', width: '100%', padding: '0.95rem' }}>Send Message</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────── SHARED COMPONENTS ─────────────────────────── */

function PageHero({ title, sub, img }: { title: string; sub: string; img: string }) {
  return (
    <div style={{ position: 'relative', height: 320, overflow: 'hidden', backgroundColor: C.card }}>
      <img src={img} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(45,39,34,0.08) 0%, rgba(45,39,34,0.03) 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 'clamp(2rem,5vw,4rem) clamp(2rem,6vw,6rem)' }}>
        <div style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.6rem' }}>{sub}</div>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(2rem,4vw,3.2rem)', color: C.lightText, lineHeight: 1.1 }}>{title}</h1>
      </div>
    </div>
  )
}

function ServiceCard({ s, go }: { s: { name: string; desc: string; price: string; duration: string; category?: string; featured?: boolean }; go: (p: Page) => void }) {
  return (
    <div style={{ background: 'linear-gradient(135deg, rgba(249,245,238,0.98), rgba(255,255,255,0.95))', padding: '1.75rem', border: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem', boxShadow: '0 16px 40px rgba(28,20,18,0.04)' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.7rem' }}>
          <div style={{ padding: '0.35rem 0.7rem', borderRadius: 999, backgroundColor: s.featured ? `${C.terra}16` : `${C.gold}16`, color: s.featured ? C.terra : C.gold, fontSize: '0.6rem', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600 }}>
            {s.category ?? 'Signature Service'}
          </div>
          <div style={{ fontSize: '0.72rem', letterSpacing: '0.12em', color: C.gold, textTransform: 'uppercase' }}>{s.duration}</div>
        </div>
        <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.15rem', marginBottom: '0.6rem' }}>{s.name}</div>
        <p style={{ fontSize: '0.87rem', color: C.muted, lineHeight: 1.7 }}>{s.desc}</p>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.25rem', color: C.terra }}>{s.price}</div>
        <button onClick={() => go('booking')} style={{ ...outlineBtn, textAlign: 'center', fontSize: '0.72rem', padding: '0.6rem 1.1rem' }}>Book This →</button>
      </div>
    </div>
  )
}

function ReviewCard({ r }: { r: typeof REVIEWS[0] }) {
  return (
    <div style={{ backgroundColor: C.card, padding: '1.75rem', border: `1px solid ${C.border}` }}>
      <div style={{ display: 'flex', gap: '2px', marginBottom: '1rem' }}>
        {'★★★★★'.split('').map((s, i) => <span key={i} style={{ color: C.gold, fontSize: '0.9rem' }}>{s}</span>)}
      </div>
      <p style={{ fontSize: '0.87rem', color: C.muted, lineHeight: 1.75, marginBottom: '1.25rem', fontStyle: 'italic' }}>"{r.text}"</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{r.name}</div>
          <div style={{ fontSize: '0.72rem', color: C.muted, marginTop: 2 }}>{r.service}</div>
        </div>
        <div style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: C.gold, backgroundColor: `${C.gold}15`, padding: '0.25rem 0.6rem' }}>{r.platform}</div>
      </div>
    </div>
  )
}

/* ─────────────────────────── FOOTER ─────────────────────────── */

function SiteFooter({ go }: { go: (p: Page) => void }) {
  const [footEmail, setFootEmail] = useState('')
  const [footDone, setFootDone]   = useState(false)
  return (
    <footer style={{ backgroundColor: C.darkBg, color: C.espresso, padding: 'clamp(3rem,7vw,6rem) 0 2rem' }}>
      <div style={{ ...pageWrap }}>
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', gap: '3rem', marginBottom: '3.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
              <img src={logoMarkCream} alt="" aria-hidden="true" style={{ height: 40, width: 'auto', display: 'block' }} />
              <div>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.5rem', lineHeight: 1.1 }}>Talau</div>
                <div style={{ fontSize: '0.55rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: C.muted }}>Beauty Collective</div>
              </div>
            </div>
            <p style={{ fontSize: '0.84rem', color: C.muted, lineHeight: 1.8, maxWidth: 260, marginBottom: '1.5rem' }}>Premium lash extensions and facial treatments in Auckland. Certified, caring, and here for you.</p>
            <div style={{ fontSize: '0.82rem', color: C.muted, lineHeight: 1.9 }}>
              <div>📍 Auckland, New Zealand</div>
              <div>📧 angtalaubrown@gmail.com</div>
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: C.gold, marginBottom: '1.25rem' }}>Navigate</div>
            {([['About', 'about'], ['Services', 'services-lash'], ['Booking', 'booking'], ['Reviews', 'reviews'], ['Certificates', 'certificates'], ['Contact', 'contact']] as [string, Page][]).map(([l, p]) => (
              <button key={p} onClick={() => go(p)} style={{ display: 'block', background: 'none', border: 'none', color: C.espresso, fontSize: '0.84rem', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", padding: '0.2rem 0', textAlign: 'left', transition: 'color 0.2s' }}>
                {l}
              </button>
            ))}
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: C.gold, marginBottom: '1.25rem' }}>Hours</div>
            {[['Tue – Fri', '10am – 6pm'], ['Saturday', '9am – 4pm'], ['Sun & Mon', 'Closed']].map(([d, h]) => (
              <div key={d} style={{ marginBottom: '0.6rem' }}>
                <div style={{ fontSize: '0.82rem', color: C.espresso, lineHeight: 1.6 }}>{d}</div>
                <div style={{ fontSize: '0.78rem', color: C.muted }}>{h}</div>
              </div>
            ))}
            <div style={{ marginTop: '1.5rem', fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.75rem' }}>Policies</div>
            {(['Cancellation Policy', 'Hygiene Policy', 'Deposit Terms'] as const).map(p => (
              <button key={p} onClick={() => go('services-policies')} style={{ display: 'block', background: 'none', border: 'none', color: C.muted, fontSize: '0.78rem', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", padding: '0.15rem 0', textAlign: 'left' }}>{p}</button>
            ))}
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: C.gold, marginBottom: '1.25rem' }}>Stay in the Loop</div>
            <p style={{ fontSize: '0.82rem', color: C.muted, lineHeight: 1.7, marginBottom: '1rem' }}>Get your 15% new-client discount plus aftercare tips and first access to bookings.</p>
            {footDone ? (
              <div style={{ fontSize: '0.85rem', color: C.gold }}>Thanks! Check your inbox ✓</div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setFootDone(true) }} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <input type="email" required placeholder="your@email.com" value={footEmail} onChange={e => setFootEmail(e.target.value)}
                  style={{ padding: '0.7rem 0.875rem', background: 'rgba(249,245,238,0.14)', border: `1px solid ${C.border}`, color: C.espresso, fontSize: '0.84rem', outline: 'none', fontFamily: "'Outfit', sans-serif" }} />
                <button type="submit" style={{ backgroundColor: C.terra, color: C.lightText, border: 'none', padding: '0.7rem', fontSize: '0.74rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>
                  Claim 15% Off
                </button>
              </form>
            )}
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(45,39,34,0.08)', paddingTop: '1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ fontSize: '0.75rem', color: C.muted }}>
            © {new Date().getFullYear()} Talau Beauty Collective. Auckland, New Zealand.
          </div>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            {['Instagram', 'Facebook'].map(s => (
              <span key={s} style={{ fontSize: '0.75rem', color: C.muted, cursor: 'pointer', letterSpacing: '0.05em' }}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────── DATA ─────────────────────────── */

const LASH_SERVICES = [
  { category: 'Featured on Fresha', featured: true, name: 'Removal Before New Set', desc: 'A quick removal service before your next set so your appointment starts smoothly and comfortably.', price: 'NZ$15', duration: '20 min' },
  { category: 'Featured on Fresha', featured: true, name: 'Lash Removal Only', desc: 'Safe, professional removal of an existing set with no damage to your natural lashes.', price: 'NZ$25', duration: '20 min' },
  { category: 'Featured on Fresha', featured: true, name: 'Foreign Lash Removal', desc: 'Ideal for removing a different lash style or previous set before a fresh application.', price: 'NZ$30', duration: '30 min' },
  { category: 'Featured on Fresha', featured: true, name: 'Hybrid', desc: 'A beautifully balanced mix of classic and volume for a softly defined, fuller effect.', price: 'NZ$77', duration: '1 hr 25 min' },
  { category: 'Signature Sets', name: 'Classic Full Set', desc: 'One extension per natural lash for a natural, defined look. Perfect for first-time extension clients.', price: 'From NZ$120', duration: '90 – 120 min' },
  { category: 'Signature Sets', name: 'Classic Infill', desc: 'Top up your classic set every 2–3 weeks to maintain that full, polished finish.', price: 'From NZ$65', duration: '60 – 75 min' },
  { category: 'Signature Sets', name: 'Volume Full Set', desc: 'Fans of 2–6 fine extensions per natural lash for a glamorous, fluffy look.', price: 'From NZ$160', duration: '120 – 150 min' },
  { category: 'Signature Sets', name: 'Volume Infill', desc: 'Keep your volume set looking its best with a regular infill appointment.', price: 'From NZ$80', duration: '75 – 90 min' },
  { category: 'Signature Sets', name: 'Mega Volume Full Set', desc: 'Maximum drama with the densest fans available. Bold, striking, and undeniably gorgeous.', price: 'From NZ$195', duration: '150 – 180 min' },
]

const FACIAL_SERVICES = [
  { name: 'Express Facial', desc: 'A quick but thorough cleanse, exfoliation, and mask — perfect for a lunchtime glow-up.', price: 'From $65', duration: '30 min' },
  { name: 'Signature Facial', desc: 'Our full facial experience: double cleanse, steam, extractions, mask, and moisturiser tailored to your skin.', price: 'From $110', duration: '60 min' },
  { name: 'Hydrating Facial', desc: 'Intensive moisture treatment for dry or dehydrated skin. Leaves you plump and radiant.', price: 'From $120', duration: '60 min' },
  { name: 'Anti-Ageing Facial', desc: 'Firming and brightening treatment focusing on fine lines, texture, and skin tone.', price: 'From $130', duration: '75 min' },
]

const REVIEWS = [
  { name: 'Sophie M.', text: 'Angelina is absolutely incredible — my lashes have never looked this good. She takes so much care and the studio feels so welcoming.', service: 'Volume Full Set', type: 'lash', platform: 'Google' },
  { name: 'Priya L.', text: 'Best facial I have ever had. My skin was glowing for two weeks. I will never go anywhere else!', service: 'Signature Facial', type: 'facials', platform: 'Facebook' },
  { name: 'Mia T.', text: 'The loyalty card is such a lovely touch. On my fourth set and the quality is so consistent. Couldn\'t recommend more.', service: 'Classic Infill', type: 'lash', platform: 'Instagram' },
  { name: 'Rachel K.', text: 'I was nervous as a first timer but Angelina put me at ease immediately. The result was beautiful and so natural.', service: 'Classic Full Set', type: 'lash', platform: 'Google' },
  { name: 'Hannah W.', text: 'Amazing experience from start to finish. The studio is so calm and Angelina really listens to what you want.', service: 'Hydrating Facial', type: 'facials', platform: 'Google' },
  { name: 'Leilani F.', text: 'My go-to for lashes. Always on time, always perfect, always kind. Truly a gem of a salon.', service: 'Volume Infill', type: 'lash', platform: 'Facebook' },
]

const AFTERCARE = [
  { icon: '💧', title: 'Keep them dry for 24 hours', body: 'Avoid water, steam, and sweat for the first 24 hours after your appointment to allow the adhesive to cure fully.' },
  { icon: '🛁', title: 'Cleanse gently every day', body: 'Use an oil-free lash cleanser daily. Dirty lashes reduce retention and can cause infections.' },
  { icon: '🙅', title: 'Avoid oil-based products', body: 'Oil breaks down lash adhesive. Check your makeup remover and moisturiser labels — anything near your eyes should be oil-free.' },
  { icon: '🌊', title: 'Skip the sauna & pool', body: 'Chlorine and prolonged heat exposure weaken the bond. Protect your lashes when swimming or in saunas.' },
  { icon: '🪮', title: 'Brush daily', body: 'Use your spoolie to gently brush lashes each morning. Never pick or pull — let them shed naturally.' },
]

const FAQS = [
  { q: 'How long do lash extensions last?', a: 'With proper aftercare, a full set will look great for 3–4 weeks. Infills every 2–3 weeks keep them full and tidy.' },
  { q: 'Will extensions damage my natural lashes?', a: 'No — when applied correctly and maintained properly, lash extensions cause no damage. Picking or rubbing them can cause breakage, which is why aftercare matters.' },
  { q: 'Can I wear mascara on my extensions?', a: 'You don\'t need to — but if you do, use only water-based, extension-safe mascara on the tips only. Never use oil-based or waterproof mascara.' },
  { q: 'What affects lash retention?', a: 'Oily skin, hormonal changes, heat, humidity, sleeping on your face, and using the wrong products can all reduce retention. Good aftercare makes the biggest difference.' },
  { q: 'Do I need a patch test?', a: 'If you have sensitive eyes or skin, we recommend a patch test 24–48 hours before your appointment. Just reach out to book one — it\'s complimentary.' },
  { q: 'When should I get an infill vs. a new set?', a: 'If you have more than 50% of your extensions remaining, an infill is sufficient. Below 50%, a full set will give you the best result.' },
]

const POLICIES = [
  { title: 'Cancellation Policy', body: 'We require 24 hours notice to cancel or reschedule an appointment. Cancellations with less than 24 hours notice will forfeit the deposit. Repeated late cancellations may result in full prepayment being required for future bookings.' },
  { title: 'Late Arrival Policy', body: 'Please arrive on time for your appointment. We allow a 10-minute grace period. Arrivals 15 minutes or more late may need to reschedule, and the deposit will be forfeited. We cannot cut into the next client\'s time.' },
  { title: 'Deposit Policy', body: 'A $30 non-refundable deposit is required to secure all appointments. This amount is deducted from your total on the day. Deposits can be transferred once if notice is given more than 24 hours in advance.' },
  { title: 'Hygiene Policy', body: 'All tools are sterilised between every client using Barbicide-certified products. Single-use items are disposed of after each appointment. Clients are asked to arrive with clean, makeup-free eyes for lash appointments. We reserve the right to decline service if hygiene standards cannot be met.' },
  { title: 'Children & Guests', body: 'For the comfort and safety of all clients, we ask that children not attend lash appointments unless they are being treated. The studio is a small, calm environment and we appreciate your understanding.' },
]
