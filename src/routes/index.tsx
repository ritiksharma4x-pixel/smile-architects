import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone, MessageCircle, Sparkles, Shield, HeartPulse, Star, Award, Stethoscope,
  Smile, Baby, Wrench, Zap, Wand2, ScanLine, MapPin, Mail, Clock, ChevronDown,
  Check, Menu, X,
} from "lucide-react";

import heroImg from "@/assets/hero-clinic.jpg";
import doctorImg from "@/assets/doctor.jpg";
import beforeImg from "@/assets/before.jpg";
import afterImg from "@/assets/after.jpg";
import techImg from "@/assets/tech.jpg";
import { Reveal, Counter, BeforeAfter } from "@/components/site-ui";

const WHATSAPP = "https://wa.me/919999999999?text=Hi%2C%20I%27d%20like%20to%20book%20a%20consultation";
const PHONE = "tel:+919999999999";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lumière Dental Studio — Premium Dental Care & Smile Design" },
      { name: "description", content: "Advanced dental treatments with modern technology and personalised care. Book your consultation at Lumière Dental Studio — 10+ years, 5000+ smiles transformed." },
      { property: "og:title", content: "Lumière Dental Studio — Premium Dental Care & Smile Design" },
      { property: "og:description", content: "Advanced dental treatments with modern technology and personalised care. Book your consultation today." },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Lumière Dental Studio" },
      { name: "twitter:description", content: "Premium dental care & smile design. Book your consultation today." },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Dentist",
          name: "Lumière Dental Studio",
          description: "Premium dental clinic offering implants, smile design, aligners and cosmetic dentistry.",
          telephone: "+91-99999-99999",
          priceRange: "$$$",
          address: { "@type": "PostalAddress", addressCountry: "IN" },
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <TrustStrip />
      <AboutDoctor />
      <Services />
      <WhyUs />
      <BeforeAfterSection />
      <Technology />
      <Process />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Contact />
      <Footer />
      <FloatingActions />
    </div>
  );
}

/* ---------- NAV ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    ["About", "#about"], ["Services", "#services"], ["Smiles", "#smiles"],
    ["Process", "#process"], ["Reviews", "#reviews"], ["Contact", "#contact"],
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-white/30 bg-background/70 backdrop-blur-xl">
      <div className="container-x flex h-18 items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl gradient-navy text-white">
            <Sparkles size={18} />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-navy">Lumière<span className="text-teal">.</span></span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="text-sm text-muted-foreground transition hover:text-navy">{l}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href={PHONE} className="inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-teal">
            <Phone size={16} /> +91 99999 99999
          </a>
          <a href="#book" className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-white shadow-soft transition hover:bg-navy-soft hover:shadow-elegant">
            Book Appointment
          </a>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container-x flex flex-col gap-4 py-4">
            {links.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)} className="text-navy">{l}</a>
            ))}
            <a href="#book" onClick={() => setOpen(false)} className="rounded-full bg-navy px-5 py-3 text-center text-sm font-medium text-white">Book Appointment</a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section id="top" className="gradient-hero relative overflow-hidden">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-4 py-1.5 text-xs font-medium tracking-widest text-teal uppercase">
            <Sparkles size={14} /> Premium Dental Care
          </div>
          <h1 className="animate-fade-up mt-6 font-display text-4xl leading-[1.05] font-semibold text-navy sm:text-5xl md:text-6xl" style={{ animationDelay: "80ms" }}>
            Your Smile Deserves <span className="italic text-teal">The Best</span> Dental Care
          </h1>
          <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: "160ms" }}>
            Experience advanced dental treatments with modern technology and personalized care from experienced professionals.
          </p>
          <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "240ms" }}>
            <a href="#book" className="group inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-medium text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-soft hover:shadow-elegant">
              Book Appointment
              <span className="transition group-hover:translate-x-1">→</span>
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white/70 px-7 py-3.5 text-sm font-medium text-navy backdrop-blur transition hover:-translate-y-0.5 hover:bg-white hover:shadow-soft">
              <MessageCircle size={16} className="text-teal" /> WhatsApp Consultation
            </a>
          </div>
          <div className="animate-fade-up mt-12 grid grid-cols-3 gap-6 border-t border-navy/10 pt-8" style={{ animationDelay: "320ms" }}>
            {[
              { n: 10, s: "+", label: "Years Experience" },
              { n: 5000, s: "+", label: "Happy Patients" },
              { n: 15, s: "+", label: "Dental Treatments" },
            ].map((t) => (
              <div key={t.label}>
                <div className="font-display text-3xl font-semibold text-navy md:text-4xl">
                  <Counter to={t.n} suffix={t.s} />
                </div>
                <div className="mt-1 text-xs tracking-wider text-muted-foreground uppercase">{t.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="animate-fade-up relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-elegant">
            <img src={heroImg} alt="Modern luxury dental clinic interior" className="animate-slow-zoom h-full w-full object-cover" width={1600} height={1200} />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
          </div>
          <div className="glass-card absolute -bottom-6 -left-6 hidden w-64 rounded-2xl p-5 sm:block">
            <div className="flex items-center gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" strokeWidth={0} />)}
            </div>
            <p className="mt-2 text-sm text-navy">"Painless, luxurious and truly world-class care."</p>
            <p className="mt-1 text-xs text-muted-foreground">— Verified Patient</p>
          </div>
          <div className="glass-card absolute -top-4 -right-4 hidden items-center gap-3 rounded-2xl p-4 sm:flex">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal/15 text-teal"><Shield size={18} /></span>
            <div className="text-sm">
              <div className="font-medium text-navy">Sterilised</div>
              <div className="text-xs text-muted-foreground">ISO-grade hygiene</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- TRUST STRIP ---------- */
function TrustStrip() {
  const items = ["Digital X-Ray", "Painless Treatment", "0% EMI Options", "5-Star Rated", "ISO Certified", "Expert Dentists"];
  return (
    <div className="border-y border-navy/10 bg-white/50">
      <div className="container-x flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-5 text-xs tracking-[0.2em] text-muted-foreground uppercase">
        {items.map((i) => <span key={i} className="flex items-center gap-2"><Check size={14} className="text-teal" /> {i}</span>)}
      </div>
    </div>
  );
}

/* ---------- ABOUT DOCTOR ---------- */
function AboutDoctor() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container-x grid gap-14 md:grid-cols-2 md:items-center">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-teal/20 to-navy/10 blur-2xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-elegant">
              <img src={doctorImg} alt="Dr. Aarav Mehta, Chief Dental Surgeon" className="h-full w-full object-cover" loading="lazy" width={1000} height={1200} />
            </div>
            <div className="glass-card absolute -right-4 bottom-8 hidden rounded-2xl p-4 sm:block">
              <div className="flex items-center gap-3">
                <Award className="text-gold" />
                <div>
                  <div className="text-sm font-medium text-navy">Award-winning</div>
                  <div className="text-xs text-muted-foreground">Cosmetic Dentist 2024</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="text-xs tracking-[0.25em] text-teal uppercase">Meet Your Dentist</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-navy md:text-5xl">Dr. Aarav Mehta</h2>
          <p className="mt-2 text-sm font-medium text-muted-foreground">BDS, MDS — Prosthodontics & Implantology</p>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Dedicated to providing comfortable, safe and personalized dental care with advanced techniques.
            With over a decade of experience, Dr. Mehta blends artistry and technology to craft smiles that feel effortlessly natural.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              { icon: Award, label: "12+ Years Experience" },
              { icon: Stethoscope, label: "5000+ Treatments" },
              { icon: Sparkles, label: "Smile Design Expert" },
              { icon: Shield, label: "International Trained" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 rounded-xl border border-navy/10 bg-white p-4 shadow-soft">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-teal/10 text-teal"><Icon size={18} /></span>
                <span className="text-sm font-medium text-navy">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- SERVICES ---------- */
function Services() {
  const items = [
    { icon: Wrench, title: "Dental Implants", desc: "Permanent, natural-looking tooth replacements with titanium implants." },
    { icon: Sparkles, title: "Teeth Whitening", desc: "Advanced whitening that brightens your smile in a single visit." },
    { icon: Wand2, title: "Smile Designing", desc: "Custom-crafted smile makeovers with veneers and reshaping." },
    { icon: Zap, title: "Root Canal Treatment", desc: "Painless, precision endodontics that save your natural tooth." },
    { icon: Smile, title: "Braces & Aligners", desc: "Invisible aligners and modern orthodontics for perfect alignment." },
    { icon: Baby, title: "Pediatric Dentistry", desc: "Gentle, playful care for your little one's first dental visits." },
  ];
  return (
    <section id="services" className="bg-secondary/40 py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs tracking-[0.25em] text-teal uppercase">Our Services</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-navy md:text-5xl">Complete Dental Care, <span className="italic">Elevated</span></h2>
            <p className="mt-4 text-muted-foreground">From routine check-ups to full smile transformations, every treatment is delivered with precision and comfort.</p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-navy/10 bg-white p-8 shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-elegant">
                <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-teal/10 blur-2xl transition group-hover:bg-teal/30" />
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl gradient-navy text-white shadow-soft">
                  <s.icon size={22} />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-navy">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-teal">
                  Learn more <span className="transition group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY US ---------- */
function WhyUs() {
  const items = [
    { icon: Stethoscope, title: "Experienced Dentist", desc: "Over a decade of hands-on clinical expertise." },
    { icon: ScanLine, title: "Advanced Technology", desc: "Digital X-Ray, intraoral scanners and CAD/CAM." },
    { icon: HeartPulse, title: "Comfortable Environment", desc: "Spa-like ambience for a relaxed experience." },
    { icon: Wand2, title: "Personalized Treatment", desc: "Every plan is tailored to your unique smile." },
    { icon: Shield, title: "Safe & Hygienic Clinic", desc: "ISO-grade sterilisation on every instrument." },
    { icon: Sparkles, title: "Patient First Approach", desc: "Transparent pricing and honest guidance." },
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.25em] text-teal uppercase">Why Choose Us</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-navy md:text-5xl">A standard of care you can <span className="italic">feel</span>.</h2>
            </div>
            <p className="max-w-md text-muted-foreground">Six reasons thousands of patients choose Lumière as their trusted dental home.</p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-navy/10 bg-navy/10 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 50}>
              <div className="group h-full bg-white p-8 transition hover:bg-secondary/60">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-teal/10 text-teal transition group-hover:bg-teal group-hover:text-white">
                  <it.icon size={20} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-navy">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- BEFORE/AFTER ---------- */
function BeforeAfterSection() {
  return (
    <section id="smiles" className="relative overflow-hidden bg-navy py-24 text-white md:py-32">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(600px 300px at 20% 20%, oklch(0.66 0.11 190 / 0.4), transparent 60%), radial-gradient(500px 300px at 80% 80%, oklch(0.82 0.11 85 / 0.25), transparent 60%)" }} />
      <div className="container-x relative grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="text-xs tracking-[0.25em] text-teal uppercase">Real Transformations</p>
          <h2 className="mt-3 font-display text-4xl leading-tight font-semibold md:text-5xl">Transforming Smiles, <span className="italic text-teal-soft">Changing Lives</span></h2>
          <p className="mt-6 max-w-md text-white/70">Drag the slider to reveal the before and after. Every smile you see was designed and delivered here at Lumière.</p>
          <div className="mt-10 flex flex-wrap gap-6">
            {[
              { k: "98%", v: "Patient satisfaction" },
              { k: "2 visits", v: "Average smile design" },
              { k: "0 pain", v: "Guaranteed comfort" },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-3xl font-semibold">{s.k}</div>
                <div className="mt-1 text-xs tracking-wider text-white/60 uppercase">{s.v}</div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={140}>
          <BeforeAfter before={beforeImg} after={afterImg} />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- TECHNOLOGY ---------- */
function Technology() {
  const items = [
    { title: "Digital X-Ray", desc: "Low-radiation instant imaging." },
    { title: "Advanced Equipment", desc: "German & Japanese chairs." },
    { title: "Modern Treatment Rooms", desc: "Spa-inspired, private suites." },
    { title: "Sterilized Environment", desc: "Class-B autoclave standard." },
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] shadow-elegant">
            <img src={techImg} alt="Advanced dental technology" className="h-full w-full object-cover" loading="lazy" width={1400} height={900} />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/70 to-transparent p-6 text-white">
              <div className="text-xs tracking-[0.25em] uppercase opacity-80">State of the Art</div>
              <div className="font-display text-2xl">Precision meets comfort</div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="text-xs tracking-[0.25em] text-teal uppercase">Technology</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-navy md:text-5xl">Modern Dental <span className="italic">Innovation</span></h2>
          <p className="mt-6 text-muted-foreground">We invest in world-class equipment so your treatment is faster, safer and remarkably comfortable.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {items.map((it) => (
              <div key={it.title} className="rounded-2xl border border-navy/10 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-elegant">
                <div className="font-display text-lg font-semibold text-navy">{it.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">{it.desc}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- PROCESS ---------- */
function Process() {
  const steps = [
    { n: "01", title: "Consultation", desc: "A relaxed conversation to understand your goals." },
    { n: "02", title: "Diagnosis", desc: "Digital scans and X-rays for precise insights." },
    { n: "03", title: "Treatment Planning", desc: "Personalised plan with clear timelines & costs." },
    { n: "04", title: "Smile Transformation", desc: "Comfortable, expert treatment — beautifully done." },
  ];
  return (
    <section id="process" className="bg-secondary/40 py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs tracking-[0.25em] text-teal uppercase">Treatment Process</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-navy md:text-5xl">A simple journey to your <span className="italic">perfect smile</span></h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="relative h-full rounded-3xl border border-navy/10 bg-white p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-elegant">
                <div className="font-display text-5xl font-semibold text-teal/30">{s.n}</div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                {i < steps.length - 1 && (
                  <div className="pointer-events-none absolute top-1/2 -right-3 hidden h-px w-6 bg-navy/20 lg:block" />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const items = [
    { name: "Priya Sharma", role: "Smile Design Patient", text: "The team made my entire smile makeover feel effortless. The results exceeded every expectation." },
    { name: "Rahul Verma", role: "Dental Implant Patient", text: "Painless, professional and genuinely caring. I finally have my confidence back after years." },
    { name: "Aditi Kapoor", role: "Aligners Patient", text: "Every visit felt like a spa appointment. The technology and attention to detail are exceptional." },
    { name: "Vikram Iyer", role: "Root Canal Patient", text: "I was terrified of dentists. Dr. Mehta changed that forever — truly painless treatment." },
  ];
  return (
    <section id="reviews" className="py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs tracking-[0.25em] text-teal uppercase">Patient Stories</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-navy md:text-5xl">Loved by <span className="italic">thousands</span> of smiles</h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {items.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <figure className="h-full rounded-3xl border border-navy/10 bg-white p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-elegant">
                <div className="flex items-center gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, j) => <Star key={j} size={16} fill="currentColor" strokeWidth={0} />)}
                </div>
                <blockquote className="mt-4 font-display text-xl leading-relaxed text-navy italic">"{t.text}"</blockquote>
                <figcaption className="mt-6 flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full gradient-navy font-medium text-white">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                  <div>
                    <div className="text-sm font-medium text-navy">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const items = [
    { q: "Is dental treatment painful?", a: "All our treatments are performed with modern anaesthesia and painless techniques. Most patients describe the experience as surprisingly comfortable." },
    { q: "How do I book an appointment?", a: "You can book instantly via the form on this page, WhatsApp, or by calling us. We typically confirm your slot within a few minutes." },
    { q: "What treatments do you provide?", a: "We offer implants, smile design, whitening, root canal, braces & aligners, pediatric dentistry, and full-mouth rehabilitation." },
    { q: "How long does treatment take?", a: "Timelines vary. Whitening takes a single visit, smile design typically two visits, and full implant journeys 3–6 months." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-secondary/40 py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="text-xs tracking-[0.25em] text-teal uppercase">FAQ</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-navy md:text-5xl">Answers to <span className="italic">your questions</span></h2>
          <p className="mt-6 text-muted-foreground">Everything you need to know before your first visit. Still curious? Chat with us on WhatsApp — we reply fast.</p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-medium text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow">
            <MessageCircle size={16} /> Ask on WhatsApp
          </a>
        </Reveal>

        <Reveal delay={120}>
          <div className="divide-y divide-navy/10 overflow-hidden rounded-3xl border border-navy/10 bg-white">
            {items.map((it, i) => {
              const isOpen = open === i;
              return (
                <button key={it.q} onClick={() => setOpen(isOpen ? null : i)} className="block w-full px-6 py-6 text-left transition hover:bg-secondary/60 md:px-8">
                  <div className="flex items-center justify-between gap-6">
                    <span className="font-display text-lg font-semibold text-navy md:text-xl">{it.q}</span>
                    <ChevronDown size={20} className={`shrink-0 text-teal transition ${isOpen ? "rotate-180" : ""}`} />
                  </div>
                  <div className={`grid transition-all duration-500 ${isOpen ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <p className="overflow-hidden text-sm leading-relaxed text-muted-foreground">{it.a}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FINAL CTA + BOOKING ---------- */
function FinalCTA() {
  return (
    <section id="book" className="py-24 md:py-32">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] gradient-navy p-8 text-white shadow-elegant md:p-16">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-teal/25 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="text-xs tracking-[0.25em] text-teal-soft uppercase">Start your journey</p>
              <h2 className="mt-3 font-display text-4xl leading-tight font-semibold md:text-5xl">Ready To Get Your <span className="italic text-teal-soft">Perfect Smile?</span></h2>
              <p className="mt-6 max-w-md text-white/75">Book your consultation today and start your journey towards a healthier and confident smile.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={PHONE} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-navy shadow-soft transition hover:-translate-y-0.5 hover:shadow-elegant">
                  <Phone size={16} /> Call Now
                </a>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 text-sm font-medium text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow">
                  <MessageCircle size={16} /> WhatsApp Now
                </a>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <BookingForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingForm() {
  const [sent, setSent] = useState(false);
  const services = ["Consultation", "Dental Implants", "Teeth Whitening", "Smile Design", "Root Canal", "Braces & Aligners"];
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSent(true); }}
      className="glass-card rounded-3xl p-6 md:p-8"
    >
      <div className="text-sm font-medium text-navy">Book Appointment</div>
      <div className="mt-1 text-xs text-muted-foreground">We reply within 15 minutes.</div>

      <div className="mt-5 grid gap-4">
        <input required placeholder="Full name" className="w-full rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" />
        <div className="grid gap-4 sm:grid-cols-2">
          <input required type="tel" placeholder="Phone number" className="w-full rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" />
          <input type="email" placeholder="Email (optional)" className="w-full rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" />
        </div>
        <select className="w-full rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-teal focus:ring-2 focus:ring-teal/20">
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
        <textarea rows={3} placeholder="Tell us briefly about your concern (optional)" className="w-full rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" />
        <button type="submit" className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-navy-soft hover:shadow-elegant">
          {sent ? "Request received ✓" : "Request Appointment"}
        </button>
        <p className="text-center text-xs text-muted-foreground">100% confidential · No spam · Free first consultation</p>
      </div>
    </form>
  );
}

/* ---------- CONTACT / MAP ---------- */
function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="text-xs tracking-[0.25em] text-teal uppercase">Visit Us</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-navy md:text-5xl">Come say <span className="italic">hello</span>.</h2>
          <p className="mt-6 text-muted-foreground">Our clinic is designed to feel like a calm retreat, not a hospital. Walk in — we're happy to show you around.</p>

          <div className="mt-8 space-y-4">
            {[
              { icon: MapPin, title: "Address", value: "12, Marine Drive, Mumbai 400020" },
              { icon: Phone, title: "Phone", value: "+91 99999 99999" },
              { icon: Mail, title: "Email", value: "care@lumieredental.in" },
              { icon: Clock, title: "Hours", value: "Mon – Sat · 9:30 AM – 8:30 PM" },
            ].map((c) => (
              <div key={c.title} className="flex items-start gap-4 rounded-2xl border border-navy/10 bg-white p-4 shadow-soft">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal/10 text-teal"><c.icon size={18} /></span>
                <div className="min-w-0">
                  <div className="text-xs tracking-wider text-muted-foreground uppercase">{c.title}</div>
                  <div className="mt-0.5 text-sm font-medium text-navy">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="overflow-hidden rounded-[2rem] border border-navy/10 shadow-elegant">
            <iframe
              title="Clinic location"
              src="https://www.google.com/maps?q=Marine+Drive+Mumbai&output=embed"
              className="h-[520px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="bg-navy py-14 text-white/70">
      <div className="container-x grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-white"><Sparkles size={18} /></span>
            <span className="font-display text-xl font-semibold tracking-tight text-white">Lumière<span className="text-teal">.</span></span>
          </div>
          <p className="mt-4 max-w-sm text-sm">Premium dental care, thoughtfully delivered. Designing confident smiles for a decade.</p>
        </div>
        <div>
          <div className="text-xs tracking-widest text-white/50 uppercase">Explore</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#about" className="hover:text-teal">About</a></li>
            <li><a href="#services" className="hover:text-teal">Services</a></li>
            <li><a href="#smiles" className="hover:text-teal">Smiles</a></li>
            <li><a href="#reviews" className="hover:text-teal">Reviews</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs tracking-widest text-white/50 uppercase">Contact</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li>+91 99999 99999</li>
            <li>care@lumieredental.in</li>
            <li>12, Marine Drive, Mumbai</li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
        <div>© {new Date().getFullYear()} Lumière Dental Studio. All rights reserved.</div>
        <div>Crafted with care.</div>
      </div>
    </footer>
  );
}

/* ---------- FLOATING ACTIONS ---------- */
function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-3 sm:right-6 sm:bottom-6">
      <a href={PHONE} aria-label="Call now" className="grid h-14 w-14 place-items-center rounded-full bg-navy text-white shadow-elegant transition hover:-translate-y-0.5">
        <Phone size={20} />
      </a>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="animate-float-pulse grid h-14 w-14 place-items-center rounded-full bg-teal text-white shadow-elegant transition hover:-translate-y-0.5">
        <MessageCircle size={22} />
      </a>
    </div>
  );
}
