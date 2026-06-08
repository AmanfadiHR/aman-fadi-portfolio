import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, ShoppingBag } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

function rgb(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ].join(',');
}

const EASE = [0.22, 1, 0.36, 1];

const PROJECTS = [
  {
    id: 1,
    title: 'AI Portfolio Generator',
    category: 'Final Year Project',
    accent: '#7C3AED',
    featured: true,
    description:
      'AI-powered portfolio creation platform built with React and Firebase. Allows users to generate professional portfolios, manage content, and create modern portfolio websites through an intuitive interface.',
    tech: ['React', 'Firebase', 'Authentication', 'AI Integration', 'Vercel'],
    liveUrl: 'https://ai-portfolio-generator-theta.vercel.app/',
    githubUrl: 'https://github.com/AmanfadiHR/ai-portfolio-generator',
    screenshots: [
      '/Projects/ai-portfolio-generator/portfolio-home.png',
      '/Projects/ai-portfolio-generator/portfolio-builder.png',
      '/Projects/ai-portfolio-generator/portfolio-Dashboard.png',
      '/Projects/ai-portfolio-generator/portfolio-auth.png',
    ],
    labels: ['Home', 'Builder', 'Dashboard', 'Auth'],
  },
  {
    id: 2,
    title: 'Weather Analytics Dashboard',
    category: 'Software Engineering Project',
    accent: '#60A5FA',
    featured: false,
    description:
      'Interactive weather analytics dashboard with real-time weather data, geolocation support, interactive maps, forecast analytics, and a fully responsive design built for performance.',
    tech: ['React', 'Vite', 'Weather API', 'Maps', 'Geolocation', 'Vercel'],
    liveUrl: 'https://weather-analytics-dashboard-amber.vercel.app/',
    githubUrl: 'https://github.com/AmanfadiHR/weather-analytics-dashboard',
    screenshots: [
      '/Projects/weather-dashboard/weather-home.png',
      '/Projects/weather-dashboard/weather-map.png',
      '/Projects/weather-dashboard/weather-analytics.png',
    ],
    labels: ['Home', 'Map View', 'Analytics'],
  },
];

const KITCHEN_LANE = {
  title: 'The Kitchen Lane',
  category: 'Academic Group Project',
  type: 'Shopify E-Commerce Store',
  accent: '#95BF47',
  description:
    'Developed and launched a Shopify-based e-commerce storefront as part of a collaborative university group project. Contributed to store setup, product organization, content management, user experience decisions, and overall digital commerce strategy.',
  chips: ['Shopify', 'E-Commerce', 'Product Management', 'Digital Commerce', 'UX Design', 'Inventory Management', 'Team Collaboration'],
  responsibilities: [
    'Shopify store setup and configuration',
    'Product listing and catalog organization',
    'Storefront customization and content management',
    'Team collaboration and project coordination',
  ],
};

/* ── Main Section ─────────────────────────────────────────────────────── */

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.proj-gsap-label',
        { opacity: 0, y: 16 },
        {
          opacity: 1, y: 0, duration: 0.65, ease: 'power3.out',
          scrollTrigger: { trigger: '.proj-gsap-label', start: 'top 88%', toggleActions: 'play none none none' },
        }
      );
      gsap.fromTo(
        '.proj-gsap-heading',
        { opacity: 0, y: 34, filter: 'blur(7px)' },
        {
          opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out', delay: 0.08,
          scrollTrigger: { trigger: '.proj-gsap-heading', start: 'top 88%', toggleActions: 'play none none none' },
        }
      );
      gsap.fromTo(
        '.proj-gsap-sub',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', delay: 0.16,
          scrollTrigger: { trigger: '.proj-gsap-sub', start: 'top 88%', toggleActions: 'play none none none' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ background: '#060915', position: 'relative', overflow: 'hidden', padding: '130px 0 140px' }}
    >
      {/* Dot grid */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.022) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }} />

      {/* Ambient glows */}
      <div aria-hidden style={{
        position: 'absolute', top: '-8%', right: '-6%', width: '550px', height: '550px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 65%)',
        filter: 'blur(55px)', pointerEvents: 'none',
      }} />
      <div aria-hidden style={{
        position: 'absolute', bottom: '5%', left: '-8%', width: '480px', height: '480px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(96,165,250,0.08) 0%, transparent 65%)',
        filter: 'blur(55px)', pointerEvents: 'none',
      }} />

      {/* Top edge */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1152px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

        {/* GSAP-animated header */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div className="proj-gsap-label" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '12px', marginBottom: '20px', opacity: 0,
          }}>
            <div style={{ width: '28px', height: '1.5px', background: '#C9A84C', borderRadius: '9999px' }} />
            <span style={{ fontSize: '0.68rem', fontWeight: 500, color: '#C9A84C', letterSpacing: '0.22em', textTransform: 'uppercase' }}>
              Projects
            </span>
            <div style={{ width: '28px', height: '1.5px', background: '#C9A84C', borderRadius: '9999px' }} />
          </div>

          <h2 className="proj-gsap-heading" style={{
            margin: '0 0 18px',
            fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)',
            fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.022em', color: '#ffffff', opacity: 0,
          }}>
            Built &amp;{' '}
            <span style={{
              background: 'linear-gradient(135deg, #7C3AED 0%, rgba(124,58,237,0.65) 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Shipped
            </span>
          </h2>

          <p className="proj-gsap-sub" style={{
            margin: '0 auto', maxWidth: '560px',
            color: 'rgba(255,255,255,0.38)', fontSize: '0.94rem', lineHeight: 1.75, fontWeight: 300, opacity: 0,
          }}>
            Live products and academic work demonstrating full-stack thinking, user-focused design, and real-world execution.
          </p>
        </div>

        {/* Project cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} flip={i % 2 === 1} />
          ))}
        </div>

        {/* Academic projects divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', margin: '56px 0 32px' }}>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.06))' }} />
          <span style={{
            fontSize: '0.62rem', fontWeight: 500,
            color: 'rgba(255,255,255,0.22)', letterSpacing: '0.18em',
            textTransform: 'uppercase', whiteSpace: 'nowrap',
          }}>
            Academic &amp; Group Projects
          </span>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.06))' }} />
        </div>

        {/* Compact card */}
        <CompactCard project={KITCHEN_LANE} />

      </div>

      {/* Bottom edge */}
      <div aria-hidden style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)',
        pointerEvents: 'none',
      }} />
    </section>
  );
}

/* ── ProjectCard ──────────────────────────────────────────────────────── */

function ProjectCard({ project, flip }) {
  const { accent } = project;
  const accentRgb = rgb(accent);

  const screenshotEl = (
    <motion.div
      className="proj-screenshot"
      initial={{ opacity: 0, x: flip ? 48 : -48, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.95, ease: EASE }}
      viewport={{ once: true, margin: '-60px' }}
      style={{
        display: 'flex', flexDirection: 'column',
        background: 'rgba(0,0,0,0.12)',
        borderRight: flip ? 'none' : '1px solid rgba(255,255,255,0.05)',
        borderLeft: flip ? '1px solid rgba(255,255,255,0.05)' : 'none',
      }}
    >
      <ScreenshotPanel
        screenshots={project.screenshots}
        labels={project.labels}
        accent={accent}
        liveUrl={project.liveUrl}
      />
    </motion.div>
  );

  const contentEl = (
    <motion.div
      className="proj-content"
      initial={{ opacity: 0, x: flip ? -48 : 48, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.95, ease: EASE, delay: 0.1 }}
      viewport={{ once: true, margin: '-60px' }}
      style={{ padding: '44px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
    >
      <ProjectContent project={project} />
    </motion.div>
  );

  return (
    <div
      className="proj-card"
      style={{
        display: 'grid',
        gridTemplateColumns: flip ? '40% 60%' : '60% 40%',
        overflow: 'hidden',
        borderRadius: '20px',
        border: `1px solid rgba(${accentRgb},0.14)`,
        background: 'rgba(255,255,255,0.022)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
      }}
    >
      {flip ? <>{contentEl}{screenshotEl}</> : <>{screenshotEl}{contentEl}</>}
    </div>
  );
}

/* ── ScreenshotPanel ──────────────────────────────────────────────────── */

function ScreenshotPanel({ screenshots, labels, accent, liveUrl }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const accentRgb = rgb(accent);

  useEffect(() => {
    if (hovered) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % screenshots.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [hovered, screenshots.length]);

  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Browser chrome */}
      <div style={{
        height: '36px', flexShrink: 0,
        background: 'rgba(5,6,16,0.98)',
        borderBottom: '1px solid rgba(255,255,255,0.055)',
        display: 'flex', alignItems: 'center', padding: '0 14px', gap: '7px',
      }}>
        {['#FF5F57', '#FFBD2E', '#28C840'].map((c, i) => (
          <span key={i} style={{ width: '11px', height: '11px', borderRadius: '50%', background: c, opacity: 0.72, flexShrink: 0 }} />
        ))}
        <div style={{
          flex: 1, margin: '0 10px', height: '20px', borderRadius: '5px',
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden', padding: '0 8px',
        }}>
          <span style={{
            fontSize: '0.58rem', color: 'rgba(255,255,255,0.22)',
            letterSpacing: '0.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>
            {liveUrl.replace('https://', '')}
          </span>
        </div>
      </div>

      {/* Screenshot area */}
      <div style={{ position: 'relative', overflow: 'hidden', flex: 1, minHeight: '300px' }}>
        {/* Zoom wrapper */}
        <motion.div
          animate={{ scale: hovered ? 1.05 : 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeIdx}
              src={screenshots[activeIdx]}
              alt={labels?.[activeIdx] ?? `Screenshot ${activeIdx + 1}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.42, ease: 'easeInOut' }}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </AnimatePresence>
        </motion.div>

        {/* Bottom gradient */}
        <div aria-hidden style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '65px',
          background: 'linear-gradient(to top, rgba(5,6,16,0.82) 0%, transparent 100%)',
          pointerEvents: 'none', zIndex: 1,
        }} />

        {/* Screen label */}
        {labels && (
          <div style={{
            position: 'absolute', top: '12px', right: '12px', zIndex: 2,
            padding: '3px 10px', borderRadius: '9999px',
            background: 'rgba(0,0,0,0.58)', backdropFilter: 'blur(10px)',
            border: `1px solid rgba(${accentRgb},0.3)`,
            fontSize: '0.6rem', fontWeight: 500, color: accent,
            letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>
            {labels[activeIdx]}
          </div>
        )}

        {/* Dot navigation */}
        <div style={{
          position: 'absolute', bottom: '14px', left: '50%', transform: 'translateX(-50%)',
          zIndex: 2, display: 'flex', gap: '7px', alignItems: 'center',
        }}>
          {screenshots.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              aria-label={`View screenshot ${i + 1}`}
              style={{
                width: i === activeIdx ? '22px' : '7px',
                height: '7px', borderRadius: '9999px', padding: 0, border: 'none', cursor: 'pointer',
                background: i === activeIdx ? accent : 'rgba(255,255,255,0.28)',
                transition: 'width 0.32s ease, background 0.32s ease',
                boxShadow: i === activeIdx ? `0 0 9px rgba(${accentRgb},0.65)` : 'none',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── CompactCard ──────────────────────────────────────────────────────── */

function CompactCard({ project }) {
  const { title, category, type, accent, description, chips, responsibilities } = project;
  const accentRgb = rgb(accent);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="proj-compact"
      initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.82, ease: EASE }}
      viewport={{ once: true, margin: '-50px' }}
      style={{
        display: 'grid',
        gridTemplateColumns: '38% 62%',
        overflow: 'hidden',
        borderRadius: '16px',
        border: `1px solid ${hovered ? `rgba(${accentRgb},0.28)` : `rgba(${accentRgb},0.12)`}`,
        background: 'rgba(255,255,255,0.022)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        boxShadow: hovered ? `0 12px 44px rgba(${accentRgb},0.12)` : 'none',
        transition: 'border-color 0.28s ease, box-shadow 0.28s ease',
        cursor: 'default',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Visual panel ── */}
      <div style={{
        position: 'relative', overflow: 'hidden',
        background: `linear-gradient(145deg, rgba(${accentRgb},0.07) 0%, rgba(6,9,21,0.92) 100%)`,
        borderRight: '1px solid rgba(255,255,255,0.05)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '32px 24px', gap: '18px', minHeight: '220px',
      }}>
        {/* Grid pattern */}
        <div aria-hidden style={{
          position: 'absolute', inset: 0,
          backgroundImage: `linear-gradient(rgba(${accentRgb},0.065) 1px, transparent 1px), linear-gradient(90deg, rgba(${accentRgb},0.065) 1px, transparent 1px)`,
          backgroundSize: '22px 22px',
        }} />

        {/* Corner glows */}
        <div aria-hidden style={{
          position: 'absolute', top: 0, left: 0, width: '140px', height: '140px',
          background: `radial-gradient(circle at top left, rgba(${accentRgb},0.2) 0%, transparent 65%)`,
          pointerEvents: 'none',
        }} />
        <div aria-hidden style={{
          position: 'absolute', bottom: 0, right: 0, width: '100px', height: '100px',
          background: `radial-gradient(circle at bottom right, rgba(${accentRgb},0.1) 0%, transparent 65%)`,
          pointerEvents: 'none',
        }} />

        {/* Icon cluster */}
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
          <motion.div
            animate={hovered ? { scale: 1.08, y: -3 } : { scale: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            style={{
              width: '58px', height: '58px', borderRadius: '15px',
              background: `rgba(${accentRgb},0.11)`,
              border: `1px solid rgba(${accentRgb},0.28)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 28px rgba(${accentRgb},0.2)`,
            }}
          >
            <ShoppingBag size={23} color={accent} strokeWidth={1.5} />
          </motion.div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 600, color: '#ffffff', letterSpacing: '0.02em', marginBottom: '2px' }}>
              The Kitchen Lane
            </div>
            <div style={{ fontSize: '0.58rem', fontWeight: 500, color: accent, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Shopify Store
            </div>
          </div>
        </div>

        {/* Abstract product grid */}
        <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', width: '100%', maxWidth: '152px' }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{
              height: '48px', borderRadius: '6px',
              background: `rgba(${accentRgb},0.055)`,
              border: `1px solid rgba(${accentRgb},0.11)`,
              padding: '6px 7px',
              display: 'flex', flexDirection: 'column', gap: '4px',
            }}>
              <div style={{ height: '4px', width: '65%', borderRadius: '2px', background: `rgba(${accentRgb},0.28)` }} />
              <div style={{ height: '3px', width: '45%', borderRadius: '2px', background: 'rgba(255,255,255,0.1)' }} />
              <div style={{ flex: 1, borderRadius: '3px', background: `rgba(${accentRgb},0.07)`, marginTop: '2px' }} />
            </div>
          ))}
        </div>

        {/* Completed badge */}
        <div style={{
          position: 'absolute', top: '12px', left: '12px', zIndex: 2,
          display: 'flex', alignItems: 'center', gap: '5px',
          padding: '3px 9px', borderRadius: '9999px',
          background: 'rgba(34,197,94,0.09)', border: '1px solid rgba(34,197,94,0.2)',
        }}>
          <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#22C55E', flexShrink: 0 }} />
          <span style={{ fontSize: '0.58rem', fontWeight: 500, color: '#22C55E', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Completed
          </span>
        </div>
      </div>

      {/* ── Content panel ── */}
      <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {/* Badges */}
        <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap', marginBottom: '14px' }}>
          <span style={{
            padding: '2px 9px', borderRadius: '9999px',
            background: `rgba(${accentRgb},0.09)`, border: `1px solid rgba(${accentRgb},0.2)`,
            fontSize: '0.58rem', fontWeight: 500, color: accent,
            letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>
            {category}
          </span>
          <span style={{
            padding: '2px 9px', borderRadius: '9999px',
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
            fontSize: '0.58rem', fontWeight: 400, color: 'rgba(255,255,255,0.32)',
            letterSpacing: '0.07em', textTransform: 'uppercase',
          }}>
            {type}
          </span>
        </div>

        {/* Title */}
        <h3 style={{
          margin: '0 0 10px',
          fontSize: '1.2rem', fontWeight: 700, lineHeight: 1.2,
          letterSpacing: '-0.016em', color: '#ffffff',
        }}>
          {title}
        </h3>

        {/* Description */}
        <p style={{
          margin: '0 0 16px',
          fontSize: '0.83rem', color: 'rgba(255,255,255,0.44)',
          lineHeight: 1.78, fontWeight: 300,
        }}>
          {description}
        </p>

        {/* Key contributions */}
        <ul style={{ margin: '0 0 18px', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '7px' }}>
          {responsibilities.map((r, i) => (
            <li key={i} style={{ display: 'flex', gap: '9px', alignItems: 'flex-start' }}>
              <span style={{
                flexShrink: 0, marginTop: '6px',
                width: '4px', height: '4px', borderRadius: '50%',
                background: accent, boxShadow: `0 0 5px rgba(${accentRgb},0.45)`,
              }} />
              <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, fontWeight: 300 }}>
                {r}
              </span>
            </li>
          ))}
        </ul>

        {/* Tech chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {chips.map((c) => (
            <span key={c} style={{
              padding: '3px 9px', borderRadius: '5px',
              background: `rgba(${accentRgb},0.07)`, border: `1px solid rgba(${accentRgb},0.14)`,
              fontSize: '0.62rem', fontWeight: 500, color: accent, letterSpacing: '0.04em',
            }}>
              {c}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ── ProjectContent ───────────────────────────────────────────────────── */

function ProjectContent({ project }) {
  const { title, category, accent, featured, description, tech, liveUrl, githubUrl } = project;
  const accentRgb = rgb(accent);

  return (
    <>
      {/* Badges */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
        {featured && (
          <span style={{
            padding: '3px 10px', borderRadius: '9999px',
            background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.22)',
            fontSize: '0.6rem', fontWeight: 600, color: '#C9A84C',
            letterSpacing: '0.12em', textTransform: 'uppercase',
          }}>
            Featured
          </span>
        )}
        <span style={{
          padding: '3px 10px', borderRadius: '9999px',
          background: `rgba(${accentRgb},0.09)`, border: `1px solid rgba(${accentRgb},0.2)`,
          fontSize: '0.6rem', fontWeight: 500, color: accent,
          letterSpacing: '0.1em', textTransform: 'uppercase',
        }}>
          {category}
        </span>
      </div>

      {/* Title */}
      <h3 style={{
        margin: '0 0 14px',
        fontSize: 'clamp(1.35rem, 2vw, 1.85rem)',
        fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.02em', color: '#ffffff',
      }}>
        {title}
      </h3>

      {/* Description */}
      <p style={{
        margin: '0 0 26px',
        fontSize: '0.88rem', color: 'rgba(255,255,255,0.48)',
        lineHeight: 1.82, fontWeight: 300,
      }}>
        {description}
      </p>

      {/* Tech stack */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '34px' }}>
        {tech.map((t) => (
          <span key={t} style={{
            padding: '4px 11px', borderRadius: '6px',
            background: `rgba(${accentRgb},0.07)`, border: `1px solid rgba(${accentRgb},0.16)`,
            fontSize: '0.68rem', fontWeight: 500, color: accent, letterSpacing: '0.04em',
          }}>
            {t}
          </span>
        ))}
      </div>

      {/* CTA buttons */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <motion.a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '7px',
            padding: '0.6rem 1.25rem', borderRadius: '9px',
            background: `linear-gradient(135deg, ${accent} 0%, rgba(${accentRgb},0.72) 100%)`,
            border: `1px solid rgba(${accentRgb},0.45)`,
            boxShadow: `0 0 20px rgba(${accentRgb},0.22)`,
            color: '#fff', fontSize: '0.8rem', fontWeight: 500,
            letterSpacing: '0.025em', textDecoration: 'none',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 35px rgba(${accentRgb},0.48)`; }}
          onMouseLeave={(e) => { e.currentTarget.style.boxShadow = `0 0 20px rgba(${accentRgb},0.22)`; }}
        >
          <ExternalLink size={13} strokeWidth={2.2} />
          Live Demo
        </motion.a>

        <motion.a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '7px',
            padding: '0.6rem 1.25rem', borderRadius: '9px',
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.62)', fontSize: '0.8rem', fontWeight: 500,
            letterSpacing: '0.025em', textDecoration: 'none',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.09)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)';
            e.currentTarget.style.color = '#ffffff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
            e.currentTarget.style.color = 'rgba(255,255,255,0.62)';
          }}
        >
          <FaGithub size={13} />
          GitHub
        </motion.a>
      </div>
    </>
  );
}
