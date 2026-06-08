import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Download, ExternalLink } from 'lucide-react';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';

function rgb(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ].join(',');
}

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.85, ease: EASE } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.65, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.08 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 20, filter: 'blur(5px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.72, ease: EASE } },
};

const CONTACT_ITEMS = [
  {
    Icon: Mail,
    label: 'Email',
    display: 'amanfadi72@gmail.com',
    href: 'mailto:amanfadi72@gmail.com',
    accent: '#7C3AED',
    isExternal: false,
  },
  {
    Icon: FaLinkedinIn,
    label: 'LinkedIn',
    display: 'linkedin.com/in/amanfadi',
    href: 'https://linkedin.com/in/amanfadi',
    accent: '#60A5FA',
    isExternal: true,
  },
  {
    Icon: FaGithub,
    label: 'GitHub',
    display: 'github.com/AmanfadiHR',
    href: 'https://github.com/AmanfadiHR',
    accent: '#C9D1D9',
    isExternal: true,
  },
  {
    Icon: MapPin,
    label: 'Location',
    display: 'Dubai, United Arab Emirates',
    href: 'https://maps.google.com/?q=Dubai,UAE',
    accent: '#C9A84C',
    isExternal: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        background: 'linear-gradient(180deg, #060915 0%, #040710 100%)',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '130px',
      }}
    >
      {/* Dot grid */}
      <div
        aria-hidden
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.022) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Ambient glows */}
      <div aria-hidden style={{
        position: 'absolute', top: '-8%', left: '-5%',
        width: '580px', height: '580px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.09) 0%, transparent 65%)',
        filter: 'blur(70px)', pointerEvents: 'none',
      }} />
      <div aria-hidden style={{
        position: 'absolute', top: '5%', right: '-6%',
        width: '520px', height: '520px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 65%)',
        filter: 'blur(70px)', pointerEvents: 'none',
      }} />
      <div aria-hidden style={{
        position: 'absolute', bottom: '18%', left: '28%',
        width: '380px', height: '380px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(96,165,250,0.055) 0%, transparent 65%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      {/* Top edge line */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.055), transparent)',
        pointerEvents: 'none',
      }} />

      {/* Main content */}
      <div style={{ maxWidth: '1152px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

        {/* Two-column grid */}
        <div
          className="contact-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'start',
            paddingBottom: '100px',
          }}
        >
          <ContactLeft />
          <ContactRight />
        </div>
      </div>

      <FooterStrip />
    </section>
  );
}

/* ── ContactLeft ───────────────────────────────────────────────────────── */

function ContactLeft() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      style={{ display: 'flex', flexDirection: 'column' }}
    >
      {/* Open to work badge */}
      <motion.div variants={fadeIn} style={{ marginBottom: '32px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '9px',
          padding: '6px 15px', borderRadius: '9999px',
          background: 'rgba(34,197,94,0.08)',
          border: '1px solid rgba(34,197,94,0.2)',
        }}>
          <motion.span
            animate={{ opacity: [1, 0.28, 1], scale: [1, 1.25, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '7px', height: '7px', borderRadius: '50%',
              background: '#22C55E', display: 'block', flexShrink: 0,
            }}
          />
          <span style={{
            fontSize: '0.68rem', fontWeight: 600, color: '#22C55E',
            letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>
            Open to Opportunities
          </span>
        </div>
      </motion.div>

      {/* Heading */}
      <motion.h2
        variants={fadeUp}
        style={{
          margin: '0 0 26px',
          fontSize: 'clamp(2.3rem, 4.2vw, 3.75rem)',
          fontWeight: 800, lineHeight: 1.08,
          letterSpacing: '-0.03em', color: '#ffffff',
        }}
      >
        Let's{' '}
        <span style={{
          background: 'linear-gradient(135deg, #C9A84C 0%, rgba(201,168,76,0.55) 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>
          Connect
        </span>
      </motion.h2>

      {/* Description */}
      <motion.p variants={fadeUp} style={{
        margin: '0 0 10px',
        fontSize: '0.98rem', color: 'rgba(255,255,255,0.5)',
        lineHeight: 1.84, fontWeight: 300,
      }}>
        Looking for an HR executive who bridges people operations with technology? I bring UAE-based expertise in talent acquisition, employee lifecycle management, Oracle ERP, and AI-powered HR solutions.
      </motion.p>

      <motion.p variants={fadeUp} style={{
        margin: '0 0 40px',
        fontSize: '0.9rem', color: 'rgba(255,255,255,0.32)',
        lineHeight: 1.76, fontWeight: 300,
      }}>
        Open to HR, recruitment, people operations, and HR technology roles across the UAE and globally.
      </motion.p>

      {/* Divider */}
      <motion.div variants={fadeIn} style={{
        height: '1px', marginBottom: '36px',
        background: 'linear-gradient(90deg, rgba(124,58,237,0.45), rgba(201,168,76,0.25), transparent)',
      }} />

      {/* CTA buttons */}
      <motion.div variants={stagger} style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>

        {/* Primary: Email */}
        <motion.a
          variants={fadeUp}
          href="mailto:amanfadi72@gmail.com"
          whileHover={{ scale: 1.025 }}
          whileTap={{ scale: 0.97 }}
          className="contact-btn-primary"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '0.88rem 1.55rem', borderRadius: '12px',
            background: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
            border: '1px solid rgba(124,58,237,0.45)',
            boxShadow: '0 0 28px rgba(124,58,237,0.26)',
            color: '#fff', fontSize: '0.87rem', fontWeight: 600,
            letterSpacing: '0.02em', textDecoration: 'none',
          }}
        >
          <Mail size={16} strokeWidth={2} />
          Send an Email
        </motion.a>

        {/* Secondary: LinkedIn */}
        <motion.a
          variants={fadeUp}
          href="https://linkedin.com/in/amanfadi"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.025 }}
          whileTap={{ scale: 0.97 }}
          className="contact-btn-linkedin"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '0.88rem 1.55rem', borderRadius: '12px',
            background: 'rgba(96,165,250,0.08)',
            border: '1px solid rgba(96,165,250,0.22)',
            color: '#60A5FA', fontSize: '0.87rem', fontWeight: 500,
            letterSpacing: '0.02em', textDecoration: 'none',
          }}
        >
          <FaLinkedinIn size={15} />
          Connect on LinkedIn
        </motion.a>

        {/* Tertiary: Resume */}
        <motion.a
          variants={fadeUp}
          href="/resume/Aman_Fadi_Resume.pdf"
          download="Aman_Fadi_Resume.pdf"
          whileHover={{ scale: 1.025 }}
          whileTap={{ scale: 0.97 }}
          className="contact-btn-resume"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '0.88rem 1.55rem', borderRadius: '12px',
            background: 'rgba(255,255,255,0.044)',
            border: '1px solid rgba(255,255,255,0.09)',
            color: 'rgba(255,255,255,0.58)', fontSize: '0.87rem', fontWeight: 500,
            letterSpacing: '0.02em', textDecoration: 'none',
          }}
        >
          <Download size={15} strokeWidth={2} />
          Download Resume
        </motion.a>
      </motion.div>
    </motion.div>
  );
}

/* ── ContactRight ──────────────────────────────────────────────────────── */

function ContactRight() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}
    >
      {CONTACT_ITEMS.map((item) => (
        <ContactCard key={item.label} item={item} />
      ))}
    </motion.div>
  );
}

/* ── ContactCard ───────────────────────────────────────────────────────── */

function ContactCard({ item }) {
  const { Icon, label, display, href, accent, isExternal } = item;
  const accentRgb = rgb(accent);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      variants={cardAnim}
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      whileHover={{ y: -3, transition: { duration: 0.22, ease: EASE } }}
      style={{
        display: 'flex', alignItems: 'center', gap: '16px',
        padding: '19px 22px',
        borderRadius: '14px',
        background: hovered ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.026)',
        border: `1px solid ${hovered ? `rgba(${accentRgb},0.3)` : 'rgba(255,255,255,0.07)'}`,
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        boxShadow: hovered ? `0 10px 34px rgba(${accentRgb},0.13)` : 'none',
        transition: 'background 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease',
        textDecoration: 'none',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Corner accent glow */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, right: 0,
        width: '90px', height: '90px',
        background: `radial-gradient(circle at top right, rgba(${accentRgb},${hovered ? '0.12' : '0.05'}) 0%, transparent 65%)`,
        pointerEvents: 'none', transition: 'background 0.22s ease',
      }} />

      {/* Icon box */}
      <div style={{
        width: '46px', height: '46px', borderRadius: '12px', flexShrink: 0,
        background: `rgba(${accentRgb},0.1)`,
        border: `1px solid rgba(${accentRgb},0.22)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: hovered ? `0 0 20px rgba(${accentRgb},0.2)` : 'none',
        transition: 'box-shadow 0.22s ease',
      }}>
        <Icon size={18} color={accent} strokeWidth={1.8} />
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: '0.62rem', fontWeight: 500, color: 'rgba(255,255,255,0.28)',
          letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '5px',
        }}>
          {label}
        </div>
        <div style={{
          fontSize: '0.86rem', fontWeight: 500,
          color: hovered ? '#ffffff' : 'rgba(255,255,255,0.75)',
          letterSpacing: '-0.005em', transition: 'color 0.2s ease',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {display}
        </div>
      </div>

      {/* Arrow icon — fades in on hover */}
      <motion.div
        animate={{ x: hovered ? 0 : -5, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.18 }}
        style={{ flexShrink: 0 }}
      >
        <ExternalLink size={15} color={accent} strokeWidth={1.8} />
      </motion.div>
    </motion.a>
  );
}

/* ── FooterStrip ───────────────────────────────────────────────────────── */

function FooterStrip() {
  return (
    <div style={{
      borderTop: '1px solid rgba(255,255,255,0.05)',
      position: 'relative', zIndex: 1,
    }}>
      <div
        className="contact-footer"
        style={{
          maxWidth: '1152px', margin: '0 auto', padding: '22px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '10px',
        }}
      >
        <div style={{ fontSize: '0.73rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.03em' }}>
          © 2026 Aman Fadi · All rights reserved
        </div>
        <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.04em' }}>
          Built with React · Framer Motion · Tailwind CSS
        </div>
      </div>
    </div>
  );
}
