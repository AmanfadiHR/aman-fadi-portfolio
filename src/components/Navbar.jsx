import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home',           id: 'hero'           },
  { label: 'About',          id: 'about'          },
  { label: 'Toolkit',        id: 'toolkit'        },
  { label: 'Experience',     id: 'experience'     },
  { label: 'Projects',       id: 'projects'       },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact',        id: 'contact'        },
];

// ─── Scroll-spy geometry ───────────────────────────────────────────────────
//
//  We observe each section with a single IntersectionObserver whose root is
//  the viewport minus two margins:
//
//    top:    -90px   clears the fixed navbar (≈68px tall + padding + buffer)
//    bottom: -15%    clips the bottom so the zone stops at ~85% of viewport
//
//  A section "enters" the zone as its top crosses the 90px line while the
//  user scrolls down, and "exits" when its bottom scrolls above that line.
//
//  Strategy: maintain a plain object { [sectionId]: boolean } of which
//  sections are currently in the zone. On each IO callback, pick the FIRST
//  nav item (= DOM order = page order) whose entry is true. This means:
//
//    • When both the leaving section (A) and entering section (B) co-intersect
//      the zone during a scroll transition, we still report A — it was first.
//    • The switch to B happens only once A's bottom clears the 90px boundary.
//    • This gives exactly one active item at all times with a natural feel.
//
//  IntersectionObserver works at the browser level, independent of whether
//  Lenis drives scroll via native window.scrollTo() or CSS transforms. It
//  directly observes visual viewport intersection, making it the correct tool
//  for Lenis-powered smooth-scroll portfolios.
//
const IO_ROOT_MARGIN = '-90px 0px -15% 0px';

export default function Navbar() {
  const [scrolled,      setScrolled]      = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen,      setMenuOpen]      = useState(false);

  // ── Navbar background: dims once user scrolls past the hero ──────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Active-section scroll-spy via IntersectionObserver ───────────────────
  useEffect(() => {
    // Plain object — not React state — so mutations don't trigger re-renders.
    // The IO callback is the only writer; setActiveSection is the only way
    // results reach React.
    const inZone = {};

    const pickActive = () => {
      const hit = NAV_ITEMS.find(({ id }) => inZone[id] === true);
      if (hit) setActiveSection(hit.id);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          inZone[target.id] = isIntersecting;
        });
        pickActive();
      },
      { rootMargin: IO_ROOT_MARGIN, threshold: 0 },
    );

    // Observe every section; skip gracefully if the element isn't in the DOM
    // yet (e.g. lazy-loaded sections or a missing id).
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Cleanup: IO automatically stops observing when disconnected.
    return () => observer.disconnect();
  }, []);

  // ── Close mobile menu on desktop resize ──────────────────────────────────
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      {/* ── Floating Bar ───────────────────────────────────── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{ padding: '14px 20px 0' }}
      >
        <div
          className="max-w-6xl mx-auto"
          style={{
            borderRadius: '14px',
            background: scrolled ? 'rgba(6,9,21,0.85)' : 'rgba(6,9,21,0.4)',
            backdropFilter: 'blur(22px)',
            WebkitBackdropFilter: 'blur(22px)',
            border: `1px solid ${scrolled ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.05)'}`,
            boxShadow: scrolled
              ? '0 8px 40px rgba(0,0,0,0.45), 0 1px 0 rgba(255,255,255,0.04) inset'
              : 'none',
            padding: '0 20px',
            transition: 'background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
          }}
        >
          <div className="flex items-center justify-between" style={{ height: '54px' }}>

            {/* Logo */}
            <button
              onClick={() => scrollTo('hero')}
              className="flex items-center gap-2.5 cursor-pointer"
              style={{ background: 'none', border: 'none', padding: 0 }}
              aria-label="Back to top"
            >
              <div style={{
                width: '30px', height: '30px', borderRadius: '7px',
                background: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.7rem', fontWeight: 700, color: '#fff',
                letterSpacing: '0.03em', flexShrink: 0,
                boxShadow: '0 0 12px rgba(124,58,237,0.35)',
              }}>
                AF
              </div>
              <span style={{
                fontSize: '0.875rem', fontWeight: 500,
                color: 'rgba(255,255,255,0.82)', letterSpacing: '0.01em',
              }}>
                Aman Fadi
              </span>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-0.5">
              {NAV_ITEMS.map(({ label, id }) => (
                <NavLink
                  key={id}
                  label={label}
                  isActive={activeSection === id}
                  onClick={() => scrollTo(id)}
                />
              ))}
            </nav>

            {/* Right — Resume + Hamburger */}
            <div className="flex items-center gap-2.5">
              <motion.a
                href="/resume/Aman_Fadi_Resume.pdf"
                download="Aman_Fadi_Resume.pdf"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="hidden md:inline-flex items-center gap-1.5"
                style={{
                  padding: '0.42rem 1rem', borderRadius: '7px',
                  background: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
                  border: '1px solid rgba(124,58,237,0.5)',
                  boxShadow: '0 0 14px rgba(124,58,237,0.22)',
                  color: '#fff', fontSize: '0.78rem', fontWeight: 500,
                  letterSpacing: '0.025em', textDecoration: 'none',
                  transition: 'box-shadow 0.25s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 0 28px rgba(124,58,237,0.5)')}
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 0 14px rgba(124,58,237,0.22)')}
              >
                <FileText size={12} strokeWidth={2.2} />
                Resume
              </motion.a>

              {/* Hamburger */}
              <motion.button
                whileTap={{ scale: 0.88 }}
                onClick={() => setMenuOpen((v) => !v)}
                className="flex md:hidden items-center justify-center"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                style={{
                  width: '34px', height: '34px', borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.09)',
                  background: menuOpen ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.04)',
                  color: 'rgba(255,255,255,0.7)', cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={menuOpen ? 'x' : 'menu'}
                    initial={{ rotate: -60, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 60, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    {menuOpen ? <X size={16} /> : <Menu size={16} />}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile Menu Panel ──────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 md:hidden"
              style={{ background: 'rgba(0,0,0,0.35)' }}
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed z-50 md:hidden"
              style={{
                top: '80px', left: '20px', right: '20px',
                borderRadius: '16px',
                background: 'rgba(8,11,26,0.96)',
                backdropFilter: 'blur(28px)',
                WebkitBackdropFilter: 'blur(28px)',
                border: '1px solid rgba(255,255,255,0.09)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.55), 0 1px 0 rgba(255,255,255,0.05) inset',
                padding: '10px', overflow: 'hidden',
              }}
            >
              <nav className="flex flex-col gap-0.5">
                {NAV_ITEMS.map(({ label, id }, i) => {
                  const isActive = activeSection === id;
                  return (
                    <motion.button
                      key={id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.038, duration: 0.2 }}
                      onClick={() => scrollTo(id)}
                      className="flex items-center justify-between w-full text-left"
                      style={{
                        padding: '0.72rem 0.9rem', borderRadius: '10px',
                        fontSize: '0.875rem',
                        fontWeight: isActive ? 500 : 400,
                        color: isActive ? '#C9A84C' : 'rgba(255,255,255,0.6)',
                        background: isActive ? 'rgba(201,168,76,0.08)' : 'transparent',
                        border: `1px solid ${isActive ? 'rgba(201,168,76,0.15)' : 'transparent'}`,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      {label}
                      {isActive && (
                        <span style={{
                          width: '5px', height: '5px', borderRadius: '50%',
                          background: '#C9A84C', boxShadow: '0 0 7px #C9A84C', flexShrink: 0,
                        }} />
                      )}
                    </motion.button>
                  );
                })}
              </nav>

              <div style={{ marginTop: '8px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <a
                  href="/resume/Aman_Fadi_Resume.pdf"
                  download="Aman_Fadi_Resume.pdf"
                  className="flex items-center justify-center gap-2"
                  style={{
                    padding: '0.75rem', borderRadius: '10px',
                    background: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
                    border: '1px solid rgba(124,58,237,0.45)',
                    boxShadow: '0 0 20px rgba(124,58,237,0.25)',
                    color: '#fff', fontSize: '0.875rem', fontWeight: 500,
                    letterSpacing: '0.02em', textDecoration: 'none',
                  }}
                >
                  <FileText size={14} strokeWidth={2} />
                  Download Resume
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── NavLink ───────────────────────────────────────────────────────────── */

function NavLink({ label, isActive, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        padding: '0.38rem 0.78rem', borderRadius: '6px',
        fontSize: '0.8rem',
        fontWeight: isActive ? 500 : 400,
        color: isActive
          ? '#C9A84C'
          : hovered
          ? 'rgba(255,255,255,0.88)'
          : 'rgba(255,255,255,0.48)',
        background: isActive
          ? 'rgba(201,168,76,0.09)'
          : hovered
          ? 'rgba(255,255,255,0.05)'
          : 'transparent',
        border: `1px solid ${isActive ? 'rgba(201,168,76,0.2)' : 'transparent'}`,
        cursor: 'pointer',
        transition: 'color 0.2s ease, background 0.2s ease, border-color 0.2s ease',
        letterSpacing: '0.018em',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
      {isActive && (
        <motion.span
          layoutId="nav-dot"
          style={{
            position: 'absolute', bottom: '4px',
            left: '50%', transform: 'translateX(-50%)',
            width: '3px', height: '3px', borderRadius: '50%',
            background: '#C9A84C', boxShadow: '0 0 5px #C9A84C',
            display: 'block',
          }}
        />
      )}
    </button>
  );
}
