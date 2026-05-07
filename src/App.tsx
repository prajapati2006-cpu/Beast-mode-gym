import { useEffect, useMemo, useRef, useState } from "react";
import type React from "react";
import { motion, useInView } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Car,
  Check,
  ChevronDown,
  Clock3,
  Dumbbell,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  Trophy,
  Utensils,
  X,
  Zap
} from "lucide-react";

const client = {
  gymName: "Beast Mode Gym",
  tagline: "Unleash The Beast Within",
  city: "Pune Koregaon Park",
  yearOpened: 2017,
  members: "1200+",
  phone: "9823344556",
  whatsapp: "919823344556",
  email: "beastmodepune@gmail.com",
  address: "Plot 22, North Main Road, Koregaon Park, Pune, MH 411001",
  instagram: "@beastmodepune",
  timingsWd: "Monday-Saturday: 5:00 AM - 11:00 PM",
  timingsSun: "Sunday: 6:00 AM - 2:00 PM",
  prices: { basic: 1299, pro: 2199, elite: 3499 }
};

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=Plot%2022%2C%20North%20Main%20Road%2C%20Koregaon%20Park%2C%20Pune%2C%20MH%20411001";

const img = {
  hero:
    "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1800&q=78", // REPLACE_WITH_CLIENT_PHOTO
  services:
    "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1500&q=70", // REPLACE_WITH_CLIENT_PHOTO
  about1:
    "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=76", // REPLACE_WITH_CLIENT_PHOTO
  about2:
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=76", // REPLACE_WITH_CLIENT_PHOTO
  timings:
    "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1500&q=76", // REPLACE_WITH_CLIENT_PHOTO
  thumbs: [
    "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=400&q=70",
    "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=400&q=70",
    "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=400&q=70",
    "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=400&q=70"
  ]
};

const services = [
  [
    "Weight Training",
    Dumbbell,
    "Heavy-duty strength zones built for progressive overload.",
    "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=700&q=68"
  ],
  [
    "Cardio Zone",
    Timer,
    "High-energy machines for endurance, stamina, and fat loss.",
    "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=700&q=68"
  ],
  [
    "Personal Training",
    BadgeCheck,
    "Certified coaching with focused plans and accountability.",
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=700&q=68"
  ],
  [
    "CrossFit",
    Zap,
    "Functional circuits that sharpen power, agility, and grit.",
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=68"
  ],
  [
    "MMA & Boxing",
    ShieldCheck,
    "Combat conditioning, footwork, bags, and fight-ready drills.",
    "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=700&q=68"
  ],
  [
    "Locker Room",
    Sparkles,
    "Clean changing areas with secure storage for daily training.",
    "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=700&q=68"
  ],
  [
    "Free Parking",
    Car,
    "Easy access in Koregaon Park with no parking stress.",
    "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=700&q=68"
  ],
  [
    "Diet Counseling",
    Utensils,
    "Nutrition planning that supports real, measurable results.",
    "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=700&q=68"
  ]
] as const;

const nav = ["Home", "About", "Services", "Timings", "Contact"];
const usps = [
  "12,000 sq ft Premium Floor",
  "International Certified Trainers",
  "Free Nutrition & Diet Planning",
  "Pune's #1 Gym Since 2017",
  "State-of-the-Art Equipment",
  "CrossFit & Functional Zones",
  "Hygienic Showers & Lockers",
  "Dedicated Member Community"
];

const testimonials = [
  ["Rahul S.", "Member since 6 months", "Best gym in Pune Koregaon Park! The trainers are certified and really motivating. Lost 8kg in 3 months!"],
  ["Priya M.", "Member since 1 year", "Clean facility, AC gym, and the diet plan they gave me was totally free and very helpful."],
  ["Amit K.", "Member since 8 months", "Joined for weight training and now I feel completely transformed. Highly recommend!"],
  ["Sneha R.", "Member since 10 months", "Great equipment, serious vibe, and trainers who actually correct your form every session."],
  ["Karan P.", "Member since 4 months", "The CrossFit batches are intense but very well planned. I feel stronger every single week."],
  ["Meera J.", "Member since 2 years", "The gym is clean, spacious, and never feels casual. It keeps you disciplined from day one."],
  ["Aditya N.", "Member since 9 months", "Boxing sessions helped my stamina a lot. The coaches push hard but keep it safe."],
  ["Nisha K.", "Member since 7 months", "I joined for fat loss and stayed for the community. The free diet guidance made a huge difference."]
];

const easeOut = [0.16, 1, 0.3, 1] as const;

const section: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut, staggerChildren: 0.1 } }
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeOut } }
};

function SectionBadge({ children }: { children: string }) {
  return <span className="section-badge">{children}</span>;
}

function GlowButton({ children, href = "#contact" }: { children: React.ReactNode; href?: string }) {
  return (
    <a className="btn btn-glow" href={href}>
      {children}
    </a>
  );
}

function GhostButton({ children, href = "#services" }: { children: React.ReactNode; href?: string }) {
  return (
    <a className="btn btn-ghost" href={href}>
      {children}
    </a>
  );
}

function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      className="whatsapp-glyph"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16.02 3.2C9.07 3.2 3.42 8.78 3.42 15.63c0 2.19.59 4.32 1.72 6.2L3.2 28.8l7.17-1.87a12.78 12.78 0 0 0 5.65 1.33c6.95 0 12.6-5.58 12.6-12.43S22.97 3.2 16.02 3.2Zm0 22.95c-1.82 0-3.6-.48-5.16-1.39l-.37-.22-4.25 1.11 1.13-4.08-.24-.39a10.19 10.19 0 0 1-1.59-5.55c0-5.69 4.7-10.31 10.48-10.31 5.78 0 10.48 4.62 10.48 10.31 0 5.68-4.7 10.32-10.48 10.32Zm5.75-7.73c-.32-.16-1.86-.9-2.15-1-.29-.11-.5-.16-.71.16-.21.31-.82 1-.99 1.2-.18.21-.36.23-.67.08-.31-.16-1.32-.48-2.51-1.52-.93-.81-1.56-1.82-1.74-2.13-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.11-.21.06-.39-.03-.54-.08-.16-.71-1.69-.97-2.32-.26-.61-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.39-.29.31-1.1 1.06-1.1 2.58 0 1.53 1.13 3.01 1.29 3.21.16.21 2.23 3.35 5.4 4.69.75.32 1.34.52 1.8.66.76.24 1.45.21 1.99.13.61-.09 1.86-.75 2.13-1.47.26-.72.26-1.34.18-1.47-.08-.13-.29-.21-.61-.36Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const started = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - started) / 1800, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function LazyImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} className={`lazy-img ${className || ""}`} loading="lazy" decoding="async" />;
}

function LoadingScreen() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      animate={{ opacity: show ? 1 : 0, pointerEvents: show ? "auto" : "none" }}
      transition={{ duration: 0.4 }}
    >
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="loader-title">
        Beast Mode Gym
      </motion.div>
      <div className="loader-bar">
        <motion.span initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 1.35, ease: "easeInOut" }} />
      </div>
    </motion.div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = nav.map((n) => (
    <a key={n} className="nav-link" href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}>
      {n}
    </a>
  ));

  return (
    <header className={`navbar ${scrolled ? "navbar-solid" : ""}`}>
      <a className="brand" href="#home">
        <img src="/logo.png" alt="Beast Mode Gym logo" width="36" height="36" />
        <span>Beast Mode Gym</span>
      </a>
      <nav className="desktop-nav">{links}</nav>
      <div className="nav-actions">
        <GlowButton href="#contact">Join Now</GlowButton>
        <a className="icon-btn" href={`https://wa.me/${client.whatsapp}`} aria-label="WhatsApp">
          <WhatsAppIcon size={20} />
        </a>
        <button className={`hamburger ${open ? "is-open" : ""}`} onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          <span />
          <span />
          <span />
        </button>
      </div>
      <motion.aside className="mobile-drawer" animate={{ x: open ? 0 : "100%" }} transition={{ duration: 0.32, ease: "easeOut" }}>
        <div className="drawer-links">{links}</div>
        <a className="drawer-whatsapp" href={`https://wa.me/${client.whatsapp}`}>
          <WhatsAppIcon size={20} /> WhatsApp Us
        </a>
      </motion.aside>
    </header>
  );
}

function Hero() {
  const words = client.gymName.split(" ");
  const tag = client.tagline.split(" ");
  return (
    <section id="home" className="hero">
      <div className="hero-bg" style={{ backgroundImage: `url(${img.hero})` }} />
      <div className="grain" />
      <div className="particles">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} style={{ "--x": `${(i * 29) % 100}%`, "--y": `${(i * 47) % 100}%`, "--d": `${2 + (i % 8) * 0.35}s` } as React.CSSProperties} />
        ))}
      </div>
      <motion.div className="hero-content" variants={section} initial="hidden" animate="show">
        <motion.span className="hero-badge" variants={item}>
          <Trophy size={17} /> Pune Koregaon Park's Premier Gym
        </motion.span>
        <h1>
          <span className="word-line">
            {words.map((word, index) => (
              <motion.span key={word} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + index * 0.12, duration: 0.55 }}>
                {word}
              </motion.span>
            ))}
          </span>
          <span className="word-line accent">
            {tag.map((word, index) => (
              <motion.span key={word} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 + index * 0.12, duration: 0.55 }}>
                {word}
              </motion.span>
            ))}
          </span>
        </h1>
        <motion.p variants={item}>Certified trainers. 12,000 sq ft Premium Floor. Real results.</motion.p>
        <motion.div className="hero-ctas" variants={item}>
          <GlowButton href="#contact">
            Start Training Today <ArrowRight size={18} />
          </GlowButton>
          <GhostButton href="#about">
            Watch Tour <Play size={18} />
          </GhostButton>
        </motion.div>
        <motion.div className="proof" variants={item}>
          <Star size={18} fill="currentColor" /> {client.members} Members <Minus size={14} /> Est. {client.yearOpened}
        </motion.div>
      </motion.div>
      <a className="scroll-indicator" href="#services" aria-label="Scroll to services">
        <ChevronDown />
      </a>
    </section>
  );
}

function Services() {
  return (
    <motion.section id="services" className="section services-section" variants={section} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      <div className="section-bg" style={{ backgroundImage: `url(${img.services})` }} />
      <SectionBadge>What We Offer</SectionBadge>
      <h2>Everything You Need to Win</h2>
      <div className="service-grid">
        {services.map(([name, Icon, desc, image]) => (
          <motion.article className="service-card glass-card" variants={item} key={name}>
            <div className="service-media">
              <LazyImage src={image} alt={`${name} at Beast Mode Gym`} />
            </div>
            <div className="service-body">
              <Icon className="service-icon" size={42} />
              <h3>{name}</h3>
              <p>{desc}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}

function Stats() {
  return (
    <motion.section className="stats-strip" variants={section} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      {[
        ["Since", client.yearOpened, "", "Years of Excellence"],
        ["", 1200, "+", "Happy Members"],
        ["", 10, "+", "Certified Experts"],
        ["", services.length, "", "Services Offered"]
      ].map(([prefix, number, suffix, label]) => (
        <motion.div className="stat" variants={item} key={label as string}>
          <strong>
            {prefix} <CountUp value={number as number} suffix={suffix as string} />
          </strong>
          <span>{label}</span>
        </motion.div>
      ))}
    </motion.section>
  );
}

function About() {
  return (
    <motion.section id="about" className="section about-grid" variants={section} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      <motion.div className="about-images" variants={item}>
        <LazyImage src={img.about1} alt="Clean gym floor wide shot" className="about-main" />
        <LazyImage src={img.about2} alt="Trainer coaching a member" className="about-overlap" />
      </motion.div>
      <motion.div className="about-copy" variants={section}>
        <SectionBadge>Our Story</SectionBadge>
        <h2>More Than a Gym. A Community.</h2>
        <p>Beast Mode Gym has been the fitness home of Pune Koregaon Park since 2017.</p>
        <div className="usp-list">
          {usps.map((usp) => (
            <motion.div variants={item} key={usp}>
              <Check size={18} /> {usp}
            </motion.div>
          ))}
        </div>
        <blockquote className="glass-card">"We don't just build bodies. We build discipline."</blockquote>
        <GlowButton href="#contact">
          Join Our Community <ArrowRight size={18} />
        </GlowButton>
      </motion.div>
    </motion.section>
  );
}

function Timings() {
  return (
    <motion.section id="timings" className="timings" variants={section} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      <div className="timings-photo" style={{ backgroundImage: `url(${img.timings})` }} />
      <motion.div className="timings-card glass-card" variants={item}>
        <SectionBadge>We're Open</SectionBadge>
        <h2>Ready When You Are</h2>
        <div className="clock-title">
          <Clock3 className="clock-hand" /> Training Hours
        </div>
        <div className="timing-row">
          <span>Monday - Saturday</span>
          <strong>{client.timingsWd}</strong>
        </div>
        <div className="timing-row">
          <span>Sunday</span>
          <strong>{client.timingsSun}</strong>
        </div>
        <p>Closed on National Holidays</p>
        <GlowButton href="#location">
          Visit Us Today <ArrowRight size={18} />
        </GlowButton>
      </motion.div>
    </motion.section>
  );
}

function Pricing() {
  const [yearly, setYearly] = useState(false);
  const price = (monthly: number) => (yearly ? Math.round(monthly * 12 * 0.85) : monthly);
  const suffix = yearly ? "/ year" : "/ month";
  const plans = [
    ["Basic", client.prices.basic, ["Gym Floor Access", "Locker Room", "Free Parking"], ["Personal Training", "Diet Consultation"], "Get Started", false],
    ["Pro", client.prices.pro, ["Everything in Basic", "Personal Training (4 sessions)", "Free Diet Consultation", "Steam Room Access"], [], "Join Now", true],
    ["Elite", client.prices.elite, ["Everything in Pro", "Unlimited Personal Training", "Monthly Body Assessment", "Dedicated Trainer"], [], "Go Elite", false]
  ] as const;
  return (
    <motion.section className="section pricing" variants={section} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      <SectionBadge>Membership</SectionBadge>
      <h2>Pick Your Plan</h2>
      <div className="toggle-wrap">
        <button className={!yearly ? "active" : ""} onClick={() => setYearly(false)}>
          Monthly
        </button>
        <button className={yearly ? "active" : ""} onClick={() => setYearly(true)}>
          Yearly <span>Save 15%</span>
        </button>
      </div>
      <div className="pricing-grid">
        {plans.map(([name, monthly, yes, no, cta, popular]) => (
          <motion.article className={`price-card glass-card ${popular ? "popular" : ""}`} variants={item} key={name}>
            {popular && <span className="popular-badge">Most Popular</span>}
            <h3>{name}</h3>
            <strong>₹{price(monthly).toLocaleString("en-IN")} <small>{suffix}</small></strong>
            <ul>
              {yes.map((feature) => (
                <li key={feature}>
                  <Check size={17} /> {feature}
                </li>
              ))}
              {no.map((feature) => (
                <li className="muted" key={feature}>
                  <X size={17} /> {feature}
                </li>
              ))}
            </ul>
            {popular ? <GlowButton href="#contact">{cta} <ArrowRight size={18} /></GlowButton> : <GhostButton href="#contact">{cta}</GhostButton>}
          </motion.article>
        ))}
      </div>
      <div className="reassurance">
        <span>No hidden charges</span>
        <span>Call to enquire</span>
        <span>WhatsApp Us</span>
      </div>
    </motion.section>
  );
}

function Testimonials() {
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) setIndex((i) => (i + 1) % testimonials.length);
      else setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
    }
    setTouchStart(null);
  };

  const visible = useMemo(() => [...testimonials, ...testimonials].slice(index, index + 3), [index]);
  return (
    <motion.section className="section testimonials" variants={section} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      <div className="testimonial-head">
        <div>
          <SectionBadge>Member Stories</SectionBadge>
          <h2>Real People. Real Results.</h2>
          <p>
            Members come here for structure, coaching, and a training floor that keeps the energy high.
            These stories reflect the everyday progress happening inside Beast Mode Gym.
          </p>
        </div>
        <motion.div className="rating-strip" variants={item}>
          Google <Star size={18} fill="currentColor" /> 4.9 | Based on 100+ reviews
        </motion.div>
      </div>
      <div className="testimonial-layout">
        <motion.aside className="results-panel glass-card" variants={item}>
          <LazyImage src={img.about2} alt="Trainer helping a Beast Mode Gym member" />
          <div className="results-copy">
            <span>Transformation Focus</span>
            <strong>Form checks, diet guidance, and weekly progress tracking.</strong>
            <div className="result-metrics">
              <em>8kg</em>
              <span>fat loss story</span>
              <em>1200+</em>
              <span>active members</span>
            </div>
          </div>
        </motion.aside>
        <div className="testimonial-track" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          {visible.map(([name, duration, text]) => (
            <motion.article layout className="testimonial-card glass-card" variants={item} initial={false} animate="show" key={`${name}-${index}`}>
              <div className="avatar">{name.charAt(0)}</div>
              <div className="stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
              <p>{text}</p>
              <strong>{name}</strong>
              <span>{duration}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function Contact() {
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [errors, setErrors] = useState<string[]>([]);
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const required = ["name", "phone", "interest"];
    const missing = required.filter((key) => !String(data.get(key) || "").trim());
    setErrors(missing);
    setStatus(missing.length ? "error" : "success");
    if (!missing.length) event.currentTarget.reset();
  };
  const contacts = [
    [Phone, client.phone, `tel:${client.phone}`],
    [MessageCircle, client.whatsapp, `https://wa.me/${client.whatsapp}`],
    [Mail, client.email, `mailto:${client.email}`],
    [MapPin, client.address, directionsUrl],
    [Instagram, client.instagram, "https://instagram.com/beastmodepune"]
  ] as const;
  return (
    <motion.section id="contact" className="section contact-grid" variants={section} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      <div>
        <SectionBadge>Get In Touch</SectionBadge>
        <h2>Start Your Fitness Journey</h2>
        <div className="contact-cards">
          {contacts.map(([Icon, text, href]) => (
            <motion.a className="contact-card glass-card" variants={item} href={href} key={text}>
              <Icon size={22} /> <span>{text}</span>
            </motion.a>
          ))}
        </div>
      </div>
      <motion.form className={`contact-form glass-card ${status === "error" ? "shake" : ""}`} variants={item} onSubmit={onSubmit} noValidate>
        <label className={errors.includes("name") ? "has-error" : ""}>
          <input name="name" type="text" placeholder=" " />
          <span>Full Name</span>
        </label>
        <label className={errors.includes("phone") ? "has-error" : ""}>
          <input name="phone" type="tel" placeholder=" " />
          <span>Phone Number</span>
        </label>
        <label className={errors.includes("interest") ? "has-error" : ""}>
          <select name="interest" defaultValue="">
            <option value="" disabled />
            {services.map(([name]) => <option key={name}>{name}</option>)}
          </select>
          <span>I'm interested in...</span>
        </label>
        <label>
          <textarea name="message" rows={3} placeholder=" " />
          <span>Message</span>
        </label>
        <button className="btn btn-glow" type="submit">
          Send Message <ArrowRight size={18} />
        </button>
        {status === "success" && <p className="success"><Check size={18} /> We'll call you within 24 hours!</p>}
        {status === "error" && <p className="error">Please fill the highlighted fields.</p>}
      </motion.form>
    </motion.section>
  );
}

function Location() {
  return (
    <motion.section id="location" className="section location" variants={section} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      <h2>Find Beast Mode Gym</h2>
      <div className="map-strip glass-card">
        <span><MapPin size={20} /> {client.address}</span>
        <GhostButton href={directionsUrl}>Get Directions <ArrowRight size={18} /></GhostButton>
      </div>
      <div className="map-wrap">
        <a className="map-click-layer" href={directionsUrl} target="_blank" rel="noopener noreferrer" aria-label="Open Beast Mode Gym directions in Google Maps" />
        <div className="map-card">
          <strong>Beast Mode Gym</strong>
          <span><Star size={14} fill="currentColor" /> 4.9 rating</span>
          <em>Open Now</em>
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer">Get Directions</a>
        </div>
        <iframe
          title="Beast Mode Gym location"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          src="https://maps.google.com/maps?q=Plot%2022%2C%20North%20Main%20Road%2C%20Koregaon%20Park%2C%20Pune%2C%20MH%20411001&t=&z=16&ie=UTF8&iwloc=&output=embed"
        />
      </div>
    </motion.section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <a className="brand" href="#home">
            <img src="/logo.png" alt="Beast Mode Gym logo" width="36" height="36" />
            <span>Beast Mode Gym</span>
          </a>
          <p>{client.tagline}. Premium training in {client.city}.</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <div className="footer-links">{nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}</div>
          <a className="insta" href="https://instagram.com/beastmodepune"><Instagram size={18} /> {client.instagram}</a>
        </div>
        <div className="thumbs">{img.thumbs.map((src) => <a href="https://instagram.com/beastmodepune" key={src}><LazyImage src={src} alt="Gym Instagram preview" /></a>)}</div>
      </div>
      <div className="bottom-bar">
        <span>© 2025 Beast Mode Gym | Website by <a href="https://vayradigital.com">Vayra Digital Agency</a></span>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a className="floating-wa" href={`https://wa.me/${client.whatsapp}`} aria-label="Chat with us on WhatsApp">
      <WhatsAppIcon size={25} />
      <span>Chat with us</span>
    </a>
  );
}

export default function App() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Stats />
        <About />
        <Timings />
        <Pricing />
        <Testimonials />
        <Contact />
        <Location />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
