import { useState, useEffect } from 'react'
import certImage from '@/imports/IMG_9711.jpg'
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
  cream:     '#F5EFE7',
  card:      '#EDE5D8',
  espresso:  '#1C1412',
  terra:     '#B8694A',
  gold:      '#C9A46B',
  muted:     '#9E8A7E',
  border:    'rgba(28,20,18,0.12)',
  darkBg:    '#1C1412',
}

const ANNOUNCEMENTS = [
  'New clients: 15% off your first booking — sign up for your code',
  'Now booking for August & September — limited spots available',
  'Lash aftercare kits available — ask at your next appointment',
]

export default function App() {
  const [page, setPage]               = useState<Page>('home')
  const [annIdx, setAnnIdx]           = useState(0)
  const [popup, setPopup]             = useState(false)
  const [popupDone, setPopupDone]     = useState(false)
  const [email, setEmail]             = useState('')
  const [emailDone, setEmailDone]     = useState(false)
  const [servOpen, setServOpen]       = useState(false)
  const [mobileOpen, setMobileOpen]   = useState(false)
  const [gallFilter, setGallFilter]   = useState<'all' | 'lash' | 'facials'>('all')

  useEffect(() => {
    const t = setInterval(() => setAnnIdx(i => (i + 1) % ANNOUNCEMENTS.length), 4500)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (!popupDone) {
      const t = setTimeout(() => setPopup(true), 3200)
      return () => clearTimeout(t)
    }
  }, [popupDone])

  const go = (p: Page) => {
    setPage(p)
    setServOpen(false)
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", backgroundColor: C.cream, color: C.espresso, minHeight: '100vh' }}>
      {/* ── Email Popup ── */}
      {popup && !popupDone && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(28,20,18,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div style={{ background: C.cream, maxWidth: 460, width: '100%', padding: '3rem 2.5rem', position: 'relative', textAlign: 'center', animation: 'fadeSlideIn 0.4s ease' }}>
            <button onClick={() => { setPopup(false); setPopupDone(true) }} style={{ position: 'absolute', top: '1.1rem', right: '1.4rem', background: 'none', border: 'none', fontSize: '1.4rem', color: C.muted, cursor: 'pointer', lineHeight: 1 }}>×</button>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: C.gold, marginBottom: '1rem' }}>Welcome Gift</div>
            {emailDone ? (
              <>
                <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.9rem', marginBottom: '0.75rem' }}>You're in!</h2>
                <p style={{ color: C.muted, lineHeight: 1.7 }}>Check your inbox for your 15% discount code. We can't wait to see you.</p>
                <button onClick={() => { setPopup(false); setPopupDone(true) }} style={{ marginTop: '1.75rem', backgroundColor: C.terra, color: C.cream, border: 'none', padding: '0.85rem 2rem', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}>Close</button>
              </>
            ) : (
              <>
                <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(1.6rem, 4vw, 2.1rem)', marginBottom: '0.75rem', lineHeight: 1.15 }}>15% off your<br /><em style={{ color: C.terra }}>first appointment</em></h2>
                <p style={{ color: C.muted, fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.75rem' }}>Join the Talau inner circle for exclusive offers, aftercare tips, and first access to new services.</p>
                <form onSubmit={e => { e.preventDefault(); setEmailDone(true) }} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <input type="email" required placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)}
                    style={{ padding: '0.85rem 1rem', border: `1px solid ${C.border}`, background: 'transparent', fontSize: '0.9rem', outline: 'none', fontFamily: "'Outfit', sans-serif", color: C.espresso }} />
                  <button type="submit" style={{ backgroundColor: C.terra, color: C.cream, border: 'none', padding: '0.85rem', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>
                    Claim My 15% Off
                  </button>
                </form>
                <p style={{ marginTop: '1rem', fontSize: '0.72rem', color: C.muted }}>No spam. Unsubscribe anytime.</p>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── Announcement Bar ── */}
      <div style={{ backgroundColor: C.darkBg, color: C.gold, textAlign: 'center', padding: '0.6rem 1rem', fontSize: '0.76rem', letterSpacing: '0.1em' }}>
        <span key={annIdx} className="anim-fade-in" style={{ display: 'inline-block' }}>
          {ANNOUNCEMENTS[annIdx]}
          {' · '}
          <button onClick={() => setPopup(true)} style={{ background: 'none', border: 'none', color: C.gold, textDecoration: 'underline', cursor: 'pointer', fontSize: 'inherit', fontFamily: 'inherit', letterSpacing: 'inherit' }}>
            Sign up →
          </button>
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
        {page === 'home'              && <HomePage go={go} gallFilter={gallFilter} setGallFilter={setGallFilter} setPopup={setPopup} />}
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

      <SiteFooter go={go} setPopup={setPopup} />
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
  backgroundColor: C.terra, color: C.cream, border: 'none',
  padding: '0.65rem 1.6rem', fontSize: '0.76rem', letterSpacing: '0.14em',
  textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 600,
}

const outlineBtn: React.CSSProperties = {
  backgroundColor: 'transparent', color: C.espresso, border: `1px solid rgba(28,20,18,0.3)`,
  padding: '0.65rem 1.6rem', fontSize: '0.76rem', letterSpacing: '0.14em',
  textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 500,
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: '0.65rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: C.gold, marginBottom: '1rem', fontWeight: 500 }}>{children}</div>
}

function SectionHeading({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15, color: light ? C.cream : C.espresso }}>{children}</h2>
}

const pageWrap: React.CSSProperties = { maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }

/* ─────────────────────────── HOME PAGE ─────────────────────────── */

function HomePage({ go, gallFilter, setGallFilter, setPopup }: { go: (p: Page) => void; gallFilter: string; setGallFilter: (f: any) => void; setPopup: (b: boolean) => void }) {
  return (
    <>
      <HeroSection go={go} />
      <GallerySection gallFilter={gallFilter} setGallFilter={setGallFilter} />
      <LoyaltySection setPopup={setPopup} />
      <CTABanner go={go} />
      <MissionSection go={go} />
      <CertPreview go={go} />
      <ReviewsPreview go={go} />
    </>
  )
}

/* Hero */
function HeroSection({ go }: { go: (p: Page) => void }) {
  return (
    <section className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '88vh' }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'clamp(3rem,7vw,6rem) clamp(2rem,5vw,5rem) clamp(3rem,7vw,6rem) clamp(2rem,6vw,6rem)' }}>
        <SectionLabel>Auckland, New Zealand</SectionLabel>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(2.6rem,5vw,4.4rem)', lineHeight: 1.08, marginBottom: '1.4rem' }}>
          Lashes &amp; skin,<br /><em style={{ color: C.terra }}>crafted</em><br />with care.
        </h1>
        <p style={{ fontSize: '1rem', color: C.muted, lineHeight: 1.8, maxWidth: 380, marginBottom: '2.25rem' }}>
          Premium lash extensions and facial treatments, personalised to you. Angelina TalauBrown brings certified expertise and genuine warmth to every appointment.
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
        <img src="https://images.unsplash.com/photo-1528047128849-2382ff646073?w=900&h=1100&fit=crop&auto=format" alt="Close up of beautifully applied lash extensions" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 55%, rgba(28,20,18,0.3))' }} />
        <div style={{ position: 'absolute', bottom: '2.5rem', left: '2rem', backgroundColor: C.cream, padding: '1rem 1.4rem', borderLeft: `3px solid ${C.gold}` }}>
          <div style={{ fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.muted, marginBottom: 4 }}>New clients</div>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.05rem' }}>15% off your first visit</div>
        </div>
      </div>
    </section>
  )
}

/* Gallery */
const GALLERY = [
  { id: 1, type: 'lash', src: 'https://images.unsplash.com/photo-1612864271882-5107e9e3b0ce?w=600&h=750&fit=crop&auto=format', alt: 'Lash extensions close up blue eye' },
  { id: 2, type: 'lash', src: 'https://images.unsplash.com/photo-1588683301867-c442a9ed1389?w=600&h=750&fit=crop&auto=format', alt: 'Lash extensions with black hair tie' },
  { id: 3, type: 'facials', src: 'https://images.unsplash.com/photo-1761718210055-e83ca7e2c9ad?w=600&h=750&fit=crop&auto=format', alt: 'Beautician applying facial mask treatment' },
  { id: 4, type: 'lash', src: 'https://images.unsplash.com/photo-1761475011451-8ba8cb188699?w=600&h=750&fit=crop&auto=format', alt: "Close up of woman's eye with lash extensions" },
  { id: 5, type: 'lash', src: 'https://images.unsplash.com/photo-1750967785153-ac30b4eb9ac6?w=600&h=750&fit=crop&auto=format', alt: 'Close up green eye with long lashes' },
  { id: 6, type: 'facials', src: 'https://images.unsplash.com/photo-1773565744218-d8d11de58362?w=600&h=750&fit=crop&auto=format', alt: 'Luxury skincare products arranged on wooden table' },
]

function GallerySection({ gallFilter, setGallFilter }: { gallFilter: string; setGallFilter: (f: any) => void }) {
  const items = gallFilter === 'all' ? GALLERY : GALLERY.filter(g => g.type === gallFilter)
  return (
    <section style={{ backgroundColor: C.card, padding: 'clamp(4rem,8vw,7rem) 0' }}>
      <div style={{ ...pageWrap }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div>
            <SectionLabel>Portfolio</SectionLabel>
            <SectionHeading>Our best work</SectionHeading>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {(['all', 'lash', 'facials'] as const).map(f => (
              <button key={f} onClick={() => setGallFilter(f)} style={{ background: gallFilter === f ? C.terra : 'transparent', color: gallFilter === f ? C.cream : C.espresso, border: `1px solid ${gallFilter === f ? C.terra : C.border}`, padding: '0.45rem 1rem', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 500, transition: 'all 0.2s' }}>
                {f === 'all' ? 'All' : f === 'lash' ? 'Lash Extensions' : 'Facials'}
              </button>
            ))}
          </div>
        </div>
        <div className="gallery-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          {items.map(g => (
            <div key={g.id} style={{ overflow: 'hidden', backgroundColor: C.card, aspectRatio: '4/5', position: 'relative', cursor: 'pointer' }}>
              <img src={g.src} alt={g.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(28,20,18,0.5) 0%, transparent 60%)', padding: '1.25rem 1rem 0.85rem' }}>
                <span style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: C.gold }}>{g.type === 'lash' ? 'Lash Extensions' : 'Facial Treatment'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Loyalty */
function LoyaltySection({ setPopup }: { setPopup: (b: boolean) => void }) {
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
            <button onClick={() => setPopup(true)} style={primaryBtn}>Sign Up for Updates</button>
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
    <div style={{ backgroundColor: C.terra, padding: 'clamp(2.5rem,5vw,4rem) 2rem', textAlign: 'center' }}>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(1.5rem,3vw,2.2rem)', color: C.cream, marginBottom: '1.25rem', lineHeight: 1.2 }}>
        Ready for your next appointment?
      </div>
      <button onClick={() => go('booking')} style={{ backgroundColor: C.cream, color: C.terra, border: 'none', padding: '0.85rem 2.5rem', fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>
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
            <img src="https://images.unsplash.com/photo-1779056904689-ff99fd0045a4?w=700&h=850&fit=crop&auto=format" alt="Luxury skincare products on marble counter" style={{ width: '100%', display: 'block', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', bottom: '-1.5rem', right: '-1.5rem', backgroundColor: C.terra, padding: '1.5rem', maxWidth: 200 }}>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.05rem', color: C.cream, lineHeight: 1.3 }}>Your comfort is our priority</div>
            </div>
          </div>
          <div>
            <SectionLabel>Our Story</SectionLabel>
            <SectionHeading light>Where skill meets<br /><em>soul.</em></SectionHeading>
            <div style={{ width: 48, height: 1, backgroundColor: C.gold, margin: '1.5rem 0' }} />
            <p style={{ color: 'rgba(245,239,231,0.72)', lineHeight: 1.85, fontSize: '0.95rem', marginBottom: '1.25rem' }}>
              Talau Beauty Collective was born from a belief that every client deserves to feel genuinely seen and cared for. Founded by Angelina TalauBrown, the studio blends technical excellence with a warm, unhurried approach — no rush, no compromise.
            </p>
            <p style={{ color: 'rgba(245,239,231,0.72)', lineHeight: 1.85, fontSize: '0.95rem', marginBottom: '2rem' }}>
              From classic lash sets to transformative facials, every treatment is tailored to your natural features and lifestyle. We hold our certifications not just as credentials, but as a commitment to your safety and trust.
            </p>
            <button onClick={() => go('about')} style={{ ...outlineBtn, color: C.cream, borderColor: 'rgba(245,239,231,0.35)' }}>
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
      <PageHero title="About Talau" sub="The story behind the studio" img="https://images.unsplash.com/photo-1767360963892-3353defd6584?w=1400&h=600&fit=crop&auto=format" />
      <section style={{ padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={{ ...pageWrap }}>
          <div className="mission-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>
            <div>
              <SectionLabel>Our Founder</SectionLabel>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(1.8rem,3vw,2.6rem)', marginBottom: '1.5rem', lineHeight: 1.15 }}>Angelina TalauBrown</h2>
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
            <div>
              <img src="https://images.unsplash.com/photo-1761718210055-e83ca7e2c9ad?w=700&h=850&fit=crop&auto=format" alt="Beauty treatment in progress" style={{ width: '100%', display: 'block', objectFit: 'cover' }} />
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
          <SectionLabel>Services & Pricing</SectionLabel>
          <SectionHeading>Lash Extension Menu</SectionHeading>
          <p style={{ color: C.muted, maxWidth: 560, lineHeight: 1.8, marginTop: '1rem', marginBottom: '3rem' }}>All lash sets use premium, cruelty-free materials. Patch tests are available on request. Pricing is guide-only — your exact quote will be confirmed at consultation.</p>
          <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '3rem' }}>
            {LASH_SERVICES.map(s => <ServiceCard key={s.name} s={s} go={go} />)}
          </div>
          <div style={{ backgroundColor: C.card, padding: '2rem', borderLeft: `3px solid ${C.gold}`, maxWidth: 580 }}>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.5rem' }}>Good to Know</div>
            <p style={{ fontSize: '0.88rem', color: C.muted, lineHeight: 1.75 }}>A $30 deposit is required to secure your booking. Please arrive with clean, makeup-free lashes. Late arrivals (15+ min) may need to reschedule.</p>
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
            Appointments are available Tuesday–Saturday. A $30 deposit is required to secure your booking. New clients receive 15% off — mention your signup code when booking.
          </p>
          <div style={{ backgroundColor: C.card, padding: 'clamp(2rem,5vw,4rem)', border: `1px solid ${C.border}`, marginBottom: '2.5rem' }}>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.3rem', marginBottom: '1rem' }}>Online Booking</div>
            <p style={{ color: C.muted, fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.75rem' }}>
              Click below to open the live booking calendar. Select your service, preferred date, and time — a confirmation will be sent by email with your deposit instructions.
            </p>
            <a href="mailto:angtalaubrown@gmail.com?subject=Booking%20Request" style={{ display: 'inline-block', backgroundColor: C.terra, color: C.cream, padding: '0.875rem 2.5rem', fontSize: '0.8rem', letterSpacing: '0.14em', textTransform: 'uppercase', textDecoration: 'none', fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>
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
                <button key={f} onClick={() => setFilter(f)} style={{ background: filter === f ? C.terra : 'transparent', color: filter === f ? C.cream : C.espresso, border: `1px solid ${filter === f ? C.terra : C.border}`, padding: '0.4rem 0.9rem', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", transition: 'all 0.2s' }}>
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
      <PageHero title="Certificates" sub="Our qualifications, your peace of mind" img="https://images.unsplash.com/photo-1773565744218-d8d11de58362?w=1400&h=600&fit=crop&auto=format" />
      <section style={{ padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={{ ...pageWrap }}>
          <div style={{ textAlign: 'center', maxWidth: 620, margin: '0 auto 3.5rem' }}>
            <SectionLabel>Credentials</SectionLabel>
            <SectionHeading>Fully certified &amp; insured</SectionHeading>
            <p style={{ color: C.muted, lineHeight: 1.8, marginTop: '1rem' }}>Angelina TalauBrown holds formal qualifications in lash artistry, Barbicide hygiene certification, and Shear Haven domestic violence awareness training — ensuring every client receives professional, safe, and considered care.</p>
          </div>

          <div className="cert-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
            {/* Lash cert */}
            <div style={{ border: `1px solid ${C.border}`, backgroundColor: C.card, overflow: 'hidden' }}>
              <img src={lashCertImage} alt="Certificate of Completion — Angelina TalauBrown, 1:1 Lash Intro Course, Tiare Beauty 2023" style={{ width: '100%', height: 280, display: 'block', objectFit: 'contain', backgroundColor: '#fff', padding: '0.9rem' }} />
              <div style={{ padding: '1.25rem 1.5rem' }}>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.4rem' }}>Lash Extension Certification</div>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.1rem', marginBottom: '0.35rem' }}>1:1 Lash Intro Course</div>
                <div style={{ fontSize: '0.82rem', color: C.muted }}>Issued by Tiare Beauty · 08 July 2023</div>
              </div>
            </div>

            {/* Barbicide cert */}
            <div style={{ border: `1px solid ${C.border}`, backgroundColor: C.card, overflow: 'hidden' }}>
              <img src={barbicideCertImage} alt="Barbicide Certification" style={{ width: '100%', height: 280, display: 'block', objectFit: 'contain', backgroundColor: '#fff', padding: '0.9rem' }} />
              <div style={{ padding: '1.25rem 1.5rem' }}>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.4rem' }}>Hygiene Certification</div>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.1rem', marginBottom: '0.35rem' }}>Barbicide Certification</div>
                <div style={{ fontSize: '0.82rem', color: C.muted }}>Infection prevention & hygiene standards</div>
              </div>
            </div>

            {/* Shear Haven */}
            <div style={{ border: `1px solid ${C.border}`, backgroundColor: C.card, overflow: 'hidden' }}>
              <img src={shearHavenCertImage} alt="Shear Haven Domestic Violence Training" style={{ width: '100%', height: 280, display: 'block', objectFit: 'contain', backgroundColor: '#fff', padding: '0.9rem' }} />
              <div style={{ padding: '1.25rem 1.5rem' }}>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.4rem' }}>Awareness Training</div>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.1rem', marginBottom: '0.35rem' }}>Domestic Violence Training</div>
                <div style={{ fontSize: '0.82rem', color: C.muted }}>Shear Haven Certified — creating a safe space for all clients</div>
              </div>
            </div>

            {/* Insurance placeholder */}
            <div style={{ border: `1px solid ${C.border}`, backgroundColor: C.card, overflow: 'hidden' }}>
              <div style={{ height: 200, backgroundColor: '#2a3a2a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ fontSize: '3rem' }}>🛡️</div>
                <div style={{ color: '#fff', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Public Liability</div>
              </div>
              <div style={{ padding: '1.25rem 1.5rem' }}>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.4rem' }}>Insurance</div>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.1rem', marginBottom: '0.35rem' }}>Public Liability Insured</div>
                <div style={{ fontSize: '0.82rem', color: C.muted }}>Full professional indemnity and public liability cover</div>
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
      <PageHero title="Get in Touch" sub="We'd love to hear from you" img="https://images.unsplash.com/photo-1767360963892-3353defd6584?w=1400&h=600&fit=crop&auto=format" />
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
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(28,20,18,0.65) 0%, rgba(28,20,18,0.2) 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 'clamp(2rem,5vw,4rem) clamp(2rem,6vw,6rem)' }}>
        <div style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.6rem' }}>{sub}</div>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(2rem,4vw,3.2rem)', color: C.cream, lineHeight: 1.1 }}>{title}</h1>
      </div>
    </div>
  )
}

function ServiceCard({ s, go }: { s: { name: string; desc: string; price: string; duration: string }; go: (p: Page) => void }) {
  return (
    <div style={{ backgroundColor: C.card, padding: '1.75rem', border: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.15rem', flex: 1, paddingRight: '1rem' }}>{s.name}</div>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.15rem', color: C.terra, flexShrink: 0 }}>{s.price}</div>
        </div>
        <div style={{ fontSize: '0.72rem', letterSpacing: '0.12em', color: C.gold, marginBottom: '0.75rem', textTransform: 'uppercase' }}>{s.duration}</div>
        <p style={{ fontSize: '0.87rem', color: C.muted, lineHeight: 1.7 }}>{s.desc}</p>
      </div>
      <button onClick={() => go('booking')} style={{ ...outlineBtn, textAlign: 'center', fontSize: '0.72rem' }}>Book This →</button>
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

function SiteFooter({ go, setPopup }: { go: (p: Page) => void; setPopup: (b: boolean) => void }) {
  const [footEmail, setFootEmail] = useState('')
  const [footDone, setFootDone]   = useState(false)
  return (
    <footer style={{ backgroundColor: C.darkBg, color: C.cream, padding: 'clamp(3rem,7vw,6rem) 0 2rem' }}>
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
            <p style={{ fontSize: '0.84rem', color: 'rgba(245,239,231,0.6)', lineHeight: 1.8, maxWidth: 260, marginBottom: '1.5rem' }}>Premium lash extensions and facial treatments in Auckland. Certified, caring, and here for you.</p>
            <div style={{ fontSize: '0.82rem', color: 'rgba(245,239,231,0.55)', lineHeight: 1.9 }}>
              <div>📍 Auckland, New Zealand</div>
              <div>📧 angtalaubrown@gmail.com</div>
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: C.gold, marginBottom: '1.25rem' }}>Navigate</div>
            {([['About', 'about'], ['Services', 'services-lash'], ['Booking', 'booking'], ['Reviews', 'reviews'], ['Certificates', 'certificates'], ['Contact', 'contact']] as [string, Page][]).map(([l, p]) => (
              <button key={p} onClick={() => go(p)} style={{ display: 'block', background: 'none', border: 'none', color: 'rgba(245,239,231,0.65)', fontSize: '0.84rem', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", padding: '0.2rem 0', textAlign: 'left', transition: 'color 0.2s' }}>
                {l}
              </button>
            ))}
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: C.gold, marginBottom: '1.25rem' }}>Hours</div>
            {[['Tue – Fri', '10am – 6pm'], ['Saturday', '9am – 4pm'], ['Sun & Mon', 'Closed']].map(([d, h]) => (
              <div key={d} style={{ marginBottom: '0.6rem' }}>
                <div style={{ fontSize: '0.82rem', color: 'rgba(245,239,231,0.65)', lineHeight: 1.6 }}>{d}</div>
                <div style={{ fontSize: '0.78rem', color: C.muted }}>{h}</div>
              </div>
            ))}
            <div style={{ marginTop: '1.5rem', fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.75rem' }}>Policies</div>
            {(['Cancellation Policy', 'Hygiene Policy', 'Deposit Terms'] as const).map(p => (
              <button key={p} onClick={() => go('services-policies')} style={{ display: 'block', background: 'none', border: 'none', color: 'rgba(245,239,231,0.55)', fontSize: '0.78rem', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", padding: '0.15rem 0', textAlign: 'left' }}>{p}</button>
            ))}
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: C.gold, marginBottom: '1.25rem' }}>Stay in the Loop</div>
            <p style={{ fontSize: '0.82rem', color: 'rgba(245,239,231,0.6)', lineHeight: 1.7, marginBottom: '1rem' }}>Get your 15% new-client discount plus aftercare tips and first access to bookings.</p>
            {footDone ? (
              <div style={{ fontSize: '0.85rem', color: C.gold }}>Thanks! Check your inbox ✓</div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setFootDone(true) }} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <input type="email" required placeholder="your@email.com" value={footEmail} onChange={e => setFootEmail(e.target.value)}
                  style={{ padding: '0.7rem 0.875rem', background: 'rgba(245,239,231,0.07)', border: '1px solid rgba(245,239,231,0.15)', color: C.cream, fontSize: '0.84rem', outline: 'none', fontFamily: "'Outfit', sans-serif" }} />
                <button type="submit" style={{ backgroundColor: C.terra, color: C.cream, border: 'none', padding: '0.7rem', fontSize: '0.74rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>
                  Claim 15% Off
                </button>
              </form>
            )}
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(245,239,231,0.1)', paddingTop: '1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ fontSize: '0.75rem', color: 'rgba(245,239,231,0.35)' }}>
            © {new Date().getFullYear()} Talau Beauty Collective. Auckland, New Zealand.
          </div>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            {['Instagram', 'Facebook'].map(s => (
              <span key={s} style={{ fontSize: '0.75rem', color: 'rgba(245,239,231,0.45)', cursor: 'pointer', letterSpacing: '0.05em' }}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────── DATA ─────────────────────────── */

const LASH_SERVICES = [
  { name: 'Classic Full Set', desc: 'One extension per natural lash for a natural, defined look. Perfect for first-time extension clients.', price: 'From $120', duration: '90 – 120 min' },
  { name: 'Classic Infill', desc: 'Top up your classic set every 2–3 weeks to maintain that full, polished finish.', price: 'From $65', duration: '60 – 75 min' },
  { name: 'Volume Full Set', desc: 'Fans of 2–6 fine extensions per natural lash for a glamorous, fluffy look.', price: 'From $160', duration: '120 – 150 min' },
  { name: 'Volume Infill', desc: 'Keep your volume set looking its best with a regular infill appointment.', price: 'From $80', duration: '75 – 90 min' },
  { name: 'Mega Volume Full Set', desc: 'Maximum drama with the densest fans available. Bold, striking, and undeniably gorgeous.', price: 'From $195', duration: '150 – 180 min' },
  { name: 'Lash Removal', desc: 'Safe, professional removal of extension sets with no damage to natural lashes.', price: '$25', duration: '20 – 30 min' },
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
