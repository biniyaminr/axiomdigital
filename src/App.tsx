import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hls from 'hls.js';
import { projects, testimonials, clients, Project } from './data';
import ContactModal from './ContactModal';
import ProjectDetailModal from './ProjectDetailModal';
import { Globe, ExternalLink, Star, Code, TrendingUp, Camera, Check, Copy, Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HLS_SRC = 'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8';

/* ──────────────────────────────────────────────────────
   HLS VIDEO HOOK
────────────────────────────────────────────────────── */
function useHlsVideo(videoRef: React.RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Hls.isSupported()) {
      const hls = new Hls({ enableWorker: false });
      hls.loadSource(HLS_SRC);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
      return () => hls.destroy();
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = HLS_SRC;
      video.play().catch(() => {});
    }
  }, [videoRef]);
}

/* ──────────────────────────────────────────────────────
   1. LOADING SCREEN
────────────────────────────────────────────────────── */
function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ['Engineer', 'Design', 'Scale'];

  useEffect(() => {
    const duration = 2700;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * 100));
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 300);
      }
    };
    requestAnimationFrame(tick);
  }, [onComplete]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-[9999] bg-[hsl(var(--bg))] flex flex-col p-8 md:p-12"
    >
      {/* Top-left label */}
      <div className="text-xs text-muted uppercase tracking-[0.3em] font-body">AXIOM DIGITAL</div>

      {/* Center: cycling role words */}
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={roleIndex}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="font-display italic text-5xl md:text-7xl text-text-primary/80"
          >
            {roles[roleIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Bottom: counter + progress bar */}
      <div className="flex flex-col gap-4">
        <div className="flex items-end justify-between">
          <div />
          <span className="text-9xl font-display tabular-nums text-text-primary leading-none select-none">
            {String(count).padStart(3, '0')}
          </span>
        </div>
        <div className="h-[3px] w-full bg-stroke rounded-full overflow-hidden">
          <motion.div
            className="h-full accent-gradient glow-bar rounded-full"
            style={{ scaleX: count / 100, transformOrigin: 'left center' }}
          />
        </div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────────
   2. NAVBAR
────────────────────────────────────────────────────── */
function Navbar({ onContactClick: _onContactClick }: { onContactClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Capabilities', href: '#capabilities' },
    { name: 'Tech Stack', href: '#tech-stack' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 px-6"
    >
      <div
        className={`flex items-center gap-2 px-2 py-2 rounded-full transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-md border border-white/10 bg-surface shadow-xl'
            : 'backdrop-blur-md border border-white/10 bg-surface/80'
        }`}
      >
        {/* Logo */}
        <div className="px-4 py-1.5 text-sm font-semibold tracking-tight text-text-primary">
          AXIOM DIGITAL
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-4 py-2 text-sm text-muted hover:text-text-primary transition-colors duration-200 rounded-full hover:bg-white/5"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="https://cal.com/axiomdigital/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="relative hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-text-primary border border-white/20 hover:border-transparent overflow-hidden group transition-all duration-300"
        >
          <span className="absolute inset-0 accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="relative z-10">Start a Project ↗</span>
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-text-primary"
          onClick={() => setMobileOpen(!mobileOpen)}
          id="mobile-menu-toggle"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 left-4 right-4 backdrop-blur-md border border-white/10 bg-surface rounded-2xl p-4 shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-sm text-muted hover:text-text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://cal.com/axiomdigital/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center px-5 py-3 rounded-xl text-sm font-medium text-text-primary accent-gradient"
            >
              Start a Project ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* ──────────────────────────────────────────────────────
   3. HERO
────────────────────────────────────────────────────── */
function Hero({ onContactClick: _onContactClick }: { onContactClick: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useHlsVideo(videoRef);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo(
      eyebrowRef.current,
      { opacity: 0, filter: 'blur(10px)', y: 20 },
      { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.8, ease: 'power3.out' }
    )
      .fromTo(
        headlineRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(
        subtextRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.4'
      );
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* HLS Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute bottom-0 left-0 right-0 h-48 hero-bottom-fade" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div ref={eyebrowRef} className="opacity-0 mb-8">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted px-5 py-2.5 rounded-full glass-card">
            🌍 Operating Globally from Addis Ababa&nbsp;|&nbsp;⭐ 5.0 Rated Studio
          </span>
        </div>

        <h1
          ref={headlineRef}
          className="opacity-0 text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] text-text-primary mb-8"
        >
          Crafting{' '}
          <em className="not-italic accent-gradient-text">High-Performance</em>
          <br />
          Digital Experiences.
        </h1>

        <p
          ref={subtextRef}
          className="opacity-0 text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We engineer lightning-fast websites and scalable web apps for forward-thinking brands.
        </p>

        <div ref={ctaRef} className="opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            href="https://cal.com/axiomdigital/30min"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-text-primary text-bg font-semibold text-base shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.35)] transition-all duration-300"
          >
            Book a Discovery Call <ExternalLink size={16} />
          </motion.a>
          <motion.a
            href="#work"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-8 py-4 rounded-full glass-card text-text-primary font-medium text-base hover:bg-white/10 transition-all duration-300"
          >
            Explore Our Projects
          </motion.a>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────
   4. TRUSTED CLIENTS MARQUEE
────────────────────────────────────────────────────── */
function TrustedMarquee() {
  return (
    <section className="py-12 border-y border-stroke overflow-hidden bg-surface/50">
      <div className="flex items-center gap-8 animate-marquee whitespace-nowrap">
        {[...clients, ...clients].map((client, i) => (
          <span key={i} className="text-xl md:text-2xl font-semibold text-muted hover:text-text-primary/60 transition-colors shrink-0">
            {client}&nbsp;•
          </span>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────
   5. THE POLYMATH ADVANTAGE
────────────────────────────────────────────────────── */
function PolymathAdvantage() {
  const superpowers = [
    {
      icon: <Code size={22} />,
      title: 'Technical Architecture',
      subtext: 'Expert Next.js & React engineering for lightning-fast, scalable web apps.',
      iconColor: 'text-blue-400',
      iconBg: 'bg-blue-500/10',
      hoverGlow: 'hover:shadow-[inset_0_0_40px_rgba(59,130,246,0.15)]',
      hoverBorder: 'hover:border-blue-500/40',
    },
    {
      icon: <TrendingUp size={22} />,
      title: 'Business & Conversion Strategy',
      subtext: 'Financial acumen meets digital funnels — ROI-optimized at every layer.',
      iconColor: 'text-emerald-400',
      iconBg: 'bg-emerald-500/10',
      hoverGlow: 'hover:shadow-[inset_0_0_40px_rgba(34,197,94,0.15)]',
      hoverBorder: 'hover:border-emerald-500/40',
    },
    {
      icon: <Camera size={22} />,
      title: 'Cinematic Brand Storytelling',
      subtext: 'Film school principles applied to UI motion, visual hierarchy & brand narrative.',
      iconColor: 'text-amber-400',
      iconBg: 'bg-amber-500/10',
      hoverGlow: 'hover:shadow-[inset_0_0_40px_rgba(245,158,11,0.15)]',
      hoverBorder: 'hover:border-amber-500/40',
    },
  ];

  return (
    <section id="capabilities" className="py-20 md:py-28 px-6 bg-[hsl(var(--bg))]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <p className="text-xs uppercase tracking-[0.25em] text-muted mb-6 font-body">
              Our Differentiator
            </p>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-display leading-[1] text-text-primary mb-8">
              The Polymath<br />
              <em>Advantage.</em>
            </h2>
            <p className="text-lg text-muted leading-relaxed max-w-lg">
              Led by <span className="text-text-primary font-semibold">Biniyam Dereje</span>. Bridging
              hardcore engineering, financial strategy, and cinematic art — we don't just build
              websites, we craft experiences that inspire, convert, and scale globally.
            </p>
          </motion.div>

          {/* Right: Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col gap-4"
          >
            {superpowers.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className={`group flex items-start gap-5 p-6 rounded-2xl glass-card border border-stroke ${card.hoverBorder} ${card.hoverGlow} transition-all duration-300 cursor-default`}
              >
                <div
                  className={`flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-xl ${card.iconBg} ${card.iconColor}`}
                >
                  {card.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary text-base mb-1">{card.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{card.subtext}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────
   6. SOCIAL PROOF (REVIEWS)
────────────────────────────────────────────────────── */
function SocialProof() {
  return (
    <section id="reviews" className="py-20 md:py-24 bg-surface/40 border-y border-stroke overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center items-center gap-2 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className="text-blue-400 fill-blue-400" />
            ))}
            <span className="ml-2 text-sm font-medium text-muted">5.0 / 5.0</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display leading-tight text-text-primary mb-4">
            Trusted across borders.
          </h2>
          <p className="text-lg text-muted">Rated 5.0/5 globally on Upwork & Fiverr.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((t, index) => (
            <motion.a
              key={t.id}
              href={t.platformLink}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, boxShadow: 'inset 0 0 30px rgba(59,130,246,0.08)' }}
              transition={{ duration: 0.35, delay: index * 0.1 }}
              className={`p-8 rounded-3xl glass-card border border-stroke flex flex-col justify-between transition-all duration-300 ${
                t.platform === 'Upwork' ? 'hover:border-[#14A800]/40' : 'hover:border-[#1DBF73]/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="text-blue-400 fill-blue-400" />
                    ))}
                  </div>
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                      t.platform === 'Upwork'
                        ? 'bg-[#14A800]/10 text-[#14A800] border-[#14A800]/20'
                        : 'bg-[#1DBF73]/10 text-[#1DBF73] border-[#1DBF73]/20'
                    }`}
                  >
                    {t.platform}
                  </span>
                </div>
                <p className="text-base text-text-primary/90 leading-relaxed font-medium mb-8">
                  "{t.text}"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-5 border-t border-stroke">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm uppercase ${
                    t.platform === 'Upwork' ? 'bg-[#14A800]' : 'bg-[#1DBF73]'
                  }`}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">{t.name}</p>
                  <p className="text-xs text-muted">{t.location}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────
   7. BENTO GALLERY
────────────────────────────────────────────────────── */
const GALLERY_PROJECTS = [
  { id: 1,  title: 'UniAutoApp',               category: 'SaaS',        featured: true },
  { id: 2,  title: 'Blockchain Bible App',      category: 'Web3',        featured: false },
  { id: 3,  title: 'Suq',                       category: 'E-Commerce',  featured: false },
  { id: 5,  title: 'Halada',                    category: 'Growth',      featured: false },
  { id: 6,  title: 'True Praise Sound',         category: 'Media',       featured: false },
  { id: 8,  title: 'Simama Express',            category: 'Coffee',      featured: false },
  { id: 10, title: 'Sheko Coffee',              category: 'Coffee',      featured: false },
  { id: 11, title: 'Mission 180',               category: 'Media',       featured: false },
  { id: 19, title: 'Herby Box',                 category: 'E-Commerce',  featured: false },
  { id: 13, title: 'Bluebird Millcreek',        category: 'Tech',        featured: false },
  { id: 16, title: 'Origin Coffee',             category: 'E-Commerce',  featured: false },
  { id: 17, title: 'Mobile World Prototype',    category: 'UI/UX',       featured: false },
];

function BentoGallery({ onProjectClick }: { onProjectClick: (p: Project) => void }) {
  const galleryProjects = GALLERY_PROJECTS.map(({ id, featured }) => {
    const p = projects.find((pr) => pr.id === id);
    return p ? { ...p, featured } : null;
  }).filter(Boolean) as (Project & { featured: boolean })[];

  return (
    <section id="work" className="min-h-screen bg-[hsl(var(--bg))] py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-muted mb-4 font-body">Our Work</p>
          <h2 className="text-5xl md:text-7xl font-display leading-[1] text-text-primary">
            Featured <em>projects</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryProjects.map((project, index) => (
            <BentoCard
              key={project.id}
              project={project}
              index={index}
              featured={project.featured}
              onProjectClick={onProjectClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BentoCard({
  project,
  index,
  featured,
  onProjectClick,
}: {
  project: Project;
  index: number;
  featured: boolean;
  onProjectClick: (p: Project) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.07, 0.4) }}
      onClick={() => onProjectClick(project)}
      className={`relative overflow-hidden rounded-3xl group min-h-[400px] block cursor-pointer ${
        featured ? 'md:col-span-2' : ''
      }`}
    >
      {/* Image */}
      <div className="absolute inset-0 bg-zinc-900">
        {project.image.toLowerCase().includes('logo') || project.title.includes('Simama') ? (
          <div className="w-full h-full flex items-center justify-center bg-surface">
            <img
              src={project.image}
              alt={project.title}
              className="h-[65%] w-auto object-contain transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        ) : (
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
          />
        )}
      </div>

      {/* Gradient mask */}
      <div className="absolute inset-0 card-gradient-mask" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between h-full p-6 min-h-[400px]">
        {/* Top: Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-3 py-1 text-xs rounded-full font-medium">
            {project.category}
          </span>
          <span className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-3 py-1 text-xs rounded-full font-medium flex items-center gap-1">
            <Globe size={10} /> {project.location}
          </span>
          {project.liveLink && project.liveLink !== '#' && (
            <span className="flex items-center gap-1.5 bg-emerald-500/20 backdrop-blur-md text-emerald-300 border border-emerald-500/30 px-3 py-1 text-xs rounded-full font-medium">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              Live
            </span>
          )}
        </div>

        {/* Bottom: Title */}
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight">
            {project.title}
          </h3>
          <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {project.description}
          </p>

          {/* Hover action */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            {project.liveLink && project.liveLink !== '#' && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-medium backdrop-blur-md transition-all"
              >
                <ExternalLink size={12} /> Launch Site
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────────
   8. CLIMAX FOOTER CTA
────────────────────────────────────────────────────── */
function FooterCTA() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [copied, setCopied] = useState(false);
  const email = 'benjamindereje12@gmail.com';

  useHlsVideo(videoRef);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  return (
    <footer id="contact" className="relative bg-[hsl(var(--bg))] pt-20 md:pt-28 pb-8 overflow-hidden">
      {/* Background video (flipped) */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-y-[-1] opacity-30"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[6rem] font-display leading-none text-text-primary mb-12">
            Let's Build<br />
            <em>Your Legacy.</em>
          </h2>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <motion.a
              href="https://cal.com/axiomdigital/30min"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-4 rounded-full bg-text-primary text-bg font-bold text-base shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.35)] transition-all duration-300"
            >
              Book a Discovery Call ↗
            </motion.a>
            <motion.button
              onClick={handleCopy}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 px-6 py-4 rounded-full glass-card border border-stroke hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-muted text-base group"
            >
              <span>{email}</span>
              <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
                {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
              </span>
            </motion.button>
          </div>

          {copied && (
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm text-emerald-400 mb-6"
            >
              Email copied to clipboard!
            </motion.p>
          )}
        </motion.div>

        {/* Footer bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-stroke">
          <div className="text-lg font-semibold tracking-tight text-text-primary">Axiom Digital</div>
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Axiom Digital. Crafted with precision.
          </p>
        </div>
      </div>

      {/* Bottom scrolling marquee */}
      <div className="absolute bottom-0 left-0 right-0 py-3 border-t border-stroke overflow-hidden">
        <div className="flex items-center gap-8 animate-marquee-fast whitespace-nowrap">
          {Array(10).fill('BUILDING THE FUTURE • SCALING GLOBALLY • ').map((text, i) => (
            <span key={i} className="text-xs uppercase tracking-[0.3em] text-muted/50 shrink-0">
              {text}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────────────────────────────────────────
   IMAGE ZOOM MODAL
────────────────────────────────────────────────────── */
function ImageZoomModal({ imageUrl, onClose }: { imageUrl: string | null; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {imageUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9998] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <motion.img
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            src={imageUrl}
            alt="Zoomed"
            className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ──────────────────────────────────────────────────────
   ROOT APP
────────────────────────────────────────────────────── */
export default function App() {
  const [loading, setLoading] = useState(true);
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  useEffect(() => {
    if (selectedProject || zoomedImage || contactOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedProject, zoomedImage, contactOpen]);

  return (
    <>
      <AnimatePresence>{loading && <LoadingScreen onComplete={() => setLoading(false)} />}</AnimatePresence>

      {!loading && (
        <div className="bg-[hsl(var(--bg))] text-text-primary overflow-x-hidden">
          <Navbar onContactClick={() => setContactOpen(true)} />
          <Hero onContactClick={() => setContactOpen(true)} />
          <TrustedMarquee />
          <PolymathAdvantage />
          <SocialProof />
          <BentoGallery onProjectClick={setSelectedProject} />
          <FooterCTA />
        </div>
      )}

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onImageZoom={setZoomedImage}
      />
      <ImageZoomModal imageUrl={zoomedImage} onClose={() => setZoomedImage(null)} />
    </>
  );
}
