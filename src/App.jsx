import { useEffect, useState } from 'react'
import avelorLogo from './assets/avelor-logo.jpg'
import hellenika from './assets/partners/hellenika.jpg'
import nozomi from './assets/partners/nozomi.jpg'
import sanCarlo from './assets/partners/san-carlo.jpg'
import signorSassi from './assets/partners/signor-sassi.jpg'
import belgravian from './assets/partners/belgravian.jpg'
import myazu from './assets/partners/myazu.jpg'
import agio from './assets/partners/agio.jpg'

const PARTNERS = [
  { name: 'Nozomi', img: nozomi },
  { name: 'San Carlo Cicchetti', img: sanCarlo },
  { name: 'Belgravian', img: belgravian },
  { name: 'Hellenika', img: hellenika },
  { name: 'Myazu', img: myazu },
  { name: 'Agio', img: agio },
  { name: 'Signor Sassi', img: signorSassi },
]

const WRAP = 'mx-auto w-full max-w-wrap px-7'
const SECTION = 'relative py-[clamp(72px,11vw,150px)]'
const DISPLAY = 'font-serif font-medium text-[clamp(2.1rem,4.6vw,3.4rem)] leading-[1.08] tracking-[0.01em]'

/* ---- scroll reveal ---- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* ---- icons ---- */
const iconProps = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, className: 'h-[30px] w-[30px]' }
const IconChef = () => (
  <svg {...iconProps}>
    <path d="M6 14v5a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-5" />
    <path d="M6 14a4 4 0 0 1-1-7.9A4 4 0 0 1 12 4a4 4 0 0 1 7 2.1A4 4 0 0 1 18 14H6Z" />
    <path d="M9.5 20v-3M12 20v-3M14.5 20v-3" />
  </svg>
)
const IconTruck = () => (
  <svg {...iconProps}>
    <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
    <circle cx="7" cy="18" r="1.7" />
    <circle cx="17.5" cy="18" r="1.7" />
  </svg>
)
const IconBell = () => (
  <svg {...iconProps}>
    <path d="M4 17h16M12 17a7 7 0 0 0-7-7 7 7 0 0 1 14 0 7 7 0 0 0-7 7Z" />
    <path d="M12 6V4M11 4h2" />
  </svg>
)

function SectionHead({ eyebrow, children, lead }) {
  return (
    <div className="reveal mb-[clamp(44px,6vw,72px)] flex flex-col items-center gap-[18px] text-center">
      <span className="rule"><span className="diamond" /></span>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className={DISPLAY}>{children}</h2>
      {lead && <p className="max-w-[46ch] text-muted text-[clamp(1rem,1.6vw,1.12rem)]">{lead}</p>}
    </div>
  )
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-lux ${
        scrolled
          ? 'border-white/10 bg-night/80 backdrop-blur-[14px]'
          : 'border-transparent'
      }`}
    >
      <div className={`${WRAP} flex h-[76px] items-center justify-between`}>
        <a href="#top" className="font-serif text-[1.6rem] italic tracking-[0.03em] text-gold">Avelor</a>
        <div className="flex items-center gap-9">
          <a href="#how" className="navlink hidden md:inline-block">How it works</a>
          <a href="#partners" className="navlink hidden md:inline-block">Restaurants</a>
          <a href="#experiences" className="navlink hidden md:inline-block">Occasions</a>
          <a
            href="#contact"
            className="border border-gold/30 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-gold transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-night"
          >
            Enquire
          </a>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header id="top" className="grain relative flex min-h-[100svh] items-center justify-center overflow-hidden px-0 pb-28 pt-32 text-center">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 55% at 50% 38%, rgba(201,168,106,0.10), transparent 70%), radial-gradient(120% 90% at 50% 120%, rgba(168,136,79,0.08), transparent 60%), #0a0a0c',
        }}
      />
      <div className={`${WRAP} relative z-10 flex flex-col items-center`}>
        <img
          src={avelorLogo}
          alt="Avelor — The art of fine dining, anywhere"
          className="mb-11 h-auto w-[min(420px,74vw)] drop-shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
        />
        <h1 className="font-serif font-medium text-[clamp(2.6rem,7vw,5.4rem)] leading-[1.02]">
          The table travels.
          <br />
          <em className="italic text-gold">The taste stays.</em>
        </h1>
        <p className="mt-[26px] max-w-[34ch] text-muted text-[clamp(1.02rem,2vw,1.28rem)] leading-[1.55]">
          Saudi Arabia&rsquo;s finest restaurants, served at your event — from boardrooms to weddings.
        </p>
        <div className="mt-[42px] flex flex-wrap justify-center gap-4">
          <a href="#contact" className="btn btn--solid">Plan your event</a>
          <a href="#partners" className="btn">View restaurants</a>
        </div>
      </div>
    </header>
  )
}

function Strip() {
  const items = ['Corporate Events', 'Weddings', 'Private Gatherings', 'Chef Residencies', 'Bespoke Menus']
  const row = [...items, ...items]
  return (
    <div aria-hidden className="overflow-hidden border-y border-white/10 bg-night-2 py-[22px]">
      <div className="flex w-max animate-marquee gap-[60px] whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-[60px] font-serif text-[1.3rem] tracking-[0.08em] text-muted after:text-[0.7rem] after:text-gold after:content-['✦']">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

function HowItWorks() {
  const steps = [
    { icon: <IconChef />, n: 'I', title: 'The restaurant cooks', text: 'A menu from a chef you already love, prepared in their own kitchen.' },
    { icon: <IconTruck />, n: 'II', title: 'We deliver & set up', text: 'Temperature-controlled transport and beautifully styled tables.' },
    { icon: <IconBell />, n: 'III', title: 'We serve your guests', text: 'Trained fine-dining staff host the room from first pour to last plate.' },
  ]
  return (
    <section id="how" className={SECTION}>
      <div className={WRAP}>
        <SectionHead eyebrow="How it works">
          Restaurant quality,<br />wherever you gather.
        </SectionHead>
        <div className="reveal grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="group flex flex-col items-center gap-5 bg-night px-[clamp(24px,3vw,40px)] py-[clamp(36px,4vw,54px)] text-center transition-colors duration-500 hover:bg-night-panel">
              <span className="font-serif text-[0.95rem] italic tracking-[0.1em] text-gold-deep">{s.n}</span>
              <span className="grid h-[72px] w-[72px] place-items-center rounded-full border border-gold/30 text-gold transition-all duration-500 ease-lux group-hover:-translate-y-1 group-hover:border-gold">
                {s.icon}
              </span>
              <h3 className="font-serif text-[1.55rem] font-medium leading-[1.15]">{s.title}</h3>
              <p className="max-w-[26ch] text-[0.98rem] text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Partners() {
  return (
    <section id="partners" className={`${SECTION} border-y border-white/10 bg-night-2`}>
      <div className={WRAP}>
        <SectionHead
          eyebrow="Our partner restaurants"
          lead="We partner with the restaurants discerning guests already recognise — their chefs, their menus, your table."
        >
          An address book of<br />the Kingdom&rsquo;s finest.
        </SectionHead>
        <div className="reveal grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {PARTNERS.map((p) => (
            <figure key={p.name} className="group relative flex aspect-[4/3] items-center justify-center overflow-hidden border border-white/10 bg-night p-4">
              <img
                src={p.img}
                alt={`${p.name} logo`}
                loading="lazy"
                className="max-h-full max-w-full object-contain transition-transform duration-700 ease-lux group-hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-1.5 bg-gradient-to-t from-black/90 to-transparent p-2.5 text-center text-[10.5px] uppercase tracking-[0.26em] text-ink opacity-0 transition-all duration-500 ease-lux group-hover:translate-y-0 group-hover:opacity-100">
                {p.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experiences() {
  const cards = [
    { k: 'For business', title: 'Corporate Events', text: 'Board dinners, launches and client hospitality with a signature restaurant behind every course.' },
    { k: 'For the day', title: 'Weddings', text: 'A celebrated menu, flawless service and styling that carries your evening from reception to farewell.' },
    { k: 'At home', title: 'Private Gatherings', text: 'Intimate dinners and milestones, served with the calm precision of a Michelin-minded team.' },
  ]
  return (
    <section id="experiences" className={SECTION}>
      <div className={WRAP}>
        <SectionHead eyebrow="Occasions">
          Made for the moments<br />that matter.
        </SectionHead>
        <div className="reveal grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <article
              key={c.title}
              className="relative overflow-hidden border border-white/10 bg-gradient-to-b from-night-panel to-night px-[clamp(26px,3vw,38px)] py-[clamp(34px,4vw,48px)] transition-all duration-500 ease-lux hover:-translate-y-1.5 hover:border-gold/30"
            >
              <div className="mb-5 font-serif text-[1.05rem] italic text-gold">{c.k}</div>
              <h3 className="mb-3.5 font-serif text-[1.9rem] font-medium">{c.title}</h3>
              <p className="text-base text-muted">{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section
      id="contact"
      className={`${SECTION} border-t border-white/10 text-center`}
      style={{ background: 'radial-gradient(60% 120% at 50% 0%, rgba(201,168,106,0.12), transparent 60%), #0e0e11' }}
    >
      <div className={`${WRAP} reveal`}>
        <span className="eyebrow">Enquire</span>
        <h2 className="mt-[18px] font-serif font-medium text-[clamp(2.2rem,5.2vw,4rem)] leading-[1.05]">
          Let&rsquo;s set <em className="italic text-gold">your</em> table.
        </h2>
        <p className="mx-auto mb-10 mt-[22px] max-w-[40ch] text-[1.1rem] text-muted">
          Tell us the date, the guest count and the restaurant you have in mind. We&rsquo;ll craft the rest.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="mailto:hello@avelor.sa?subject=Event%20Enquiry" className="btn btn--solid">Request a proposal</a>
          <a href="https://wa.me/966500000000" className="btn">WhatsApp us</a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night pb-10 pt-16">
      <div className={WRAP}>
        <div className="flex flex-wrap items-start justify-between gap-10 border-b border-white/10 pb-10">
          <div>
            <div className="font-serif text-[2rem] italic text-gold">Avelor</div>
            <p className="mt-2 text-[0.85rem] uppercase tracking-[0.18em] text-muted-2">The art of fine dining, anywhere</p>
          </div>
          <div className="flex flex-wrap gap-[clamp(40px,8vw,90px)]">
            <div>
              <h4 className="mb-4 text-[11px] font-normal uppercase tracking-[0.26em] text-gold">Explore</h4>
              {[['How it works', '#how'], ['Restaurants', '#partners'], ['Occasions', '#experiences']].map(([l, h]) => (
                <a key={h} href={h} className="mb-2.5 block text-[0.95rem] text-muted transition-colors duration-300 hover:text-ink">{l}</a>
              ))}
            </div>
            <div>
              <h4 className="mb-4 text-[11px] font-normal uppercase tracking-[0.26em] text-gold">Contact</h4>
              <a href="mailto:hello@avelor.sa" className="mb-2.5 block text-[0.95rem] text-muted transition-colors duration-300 hover:text-ink">hello@avelor.sa</a>
              <a href="https://wa.me/966500000000" className="mb-2.5 block text-[0.95rem] text-muted transition-colors duration-300 hover:text-ink">+966 50 000 0000</a>
              <span className="mb-2.5 block text-[0.95rem] text-muted">Riyadh, Saudi Arabia</span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-7">
          <div className="text-[0.9rem] text-muted">
            Founded by <strong className="font-normal text-ink">Haya Alshagawi</strong> · <strong className="font-normal text-ink">Norah Alhamid</strong> · <strong className="font-normal text-ink">Nasibah Almulhim</strong>
          </div>
          <div className="text-[0.78rem] uppercase tracking-[0.14em] text-muted-2">MBA 7111 · Entrepreneurship &amp; Sustainability</div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Strip />
        <HowItWorks />
        <Partners />
        <Experiences />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
