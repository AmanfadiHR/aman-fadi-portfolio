import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Users, TrendingUp, Briefcase, BarChart2, MapPin } from 'lucide-react';

/* ── Utilities ────────────────────────────────────────────────────────── */

const EASE = [0.22, 1, 0.36, 1];

function rgb(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ].join(',');
}

/* ── Data ─────────────────────────────────────────────────────────────── */

const METRICS = [
  { value: '2+',        sub: 'Years Professional Experience', gold: true  },
  { value: '200+',      sub: 'Employees Supported',           gold: false },
  { value: 'Oracle ERP',sub: 'HRIS Exposure',                 gold: false },
  { value: 'UAE',       sub: 'HR Operations Experience',      gold: true  },
];

const EXPERIENCES = [
  {
    id: 1,
    role: 'Human Resources Executive',
    duration: '2 Years',
    company: 'Al Saqr Industries LLC',
    location: 'UAE',
    period: 'May 2024 – April 2026',
    Icon: Users,
    accent: '#7C3AED',
    highlights: [
      'Supported end-to-end HR operations for a workforce of 200+ employees',
      'Coordinated recruitment activities including candidate screening and interview scheduling',
      'Managed onboarding documentation and employee lifecycle administration',
      'Maintained employee records and compliance documentation',
      'Validated attendance, overtime, and leave records for payroll preparation',
      'Supported payroll verification and WPS-related processes',
      'Coordinated salary card administration with banking partners',
      'Monitored visa renewals and employee insurance compliance',
      'Managed employee data in Oracle ERP and HRIS platforms',
      'Assisted KPI tracking and HR SOP implementation',
    ],
  },
  {
    id: 2,
    role: 'Business Development Executive',
    duration: '2 Years · Concurrent',
    company: 'Al Saqr Industries LLC',
    location: 'UAE',
    period: 'May 2024 – April 2026',
    concurrent: true,
    Icon: TrendingUp,
    accent: '#7C3AED',
    highlights: [
      'Participated in ERP implementation initiatives across business units',
      'Coordinated vendor meetings and requirement discussions',
      'Supported business process improvement projects',
      'Assisted documentation and implementation planning activities',
      'Worked with cross-functional stakeholders on operational objectives',
      'Evaluated ERP capabilities and solution alignment',
      'Supported digital transformation activities and change management',
      'Tracked project action items and maintained stakeholder communications',
    ],
  },
  {
    id: 3,
    role: 'IT Sales Consultant Intern',
    duration: '3 Months',
    company: 'Al Buraak Technology',
    location: 'UAE',
    period: 'October 2025 – December 2025',
    Icon: Briefcase,
    accent: '#60A5FA',
    highlights: [
      'Assisted lead generation and prospect research activities',
      'Maintained sales pipeline records and CRM data',
      'Participated in client meetings and product demonstrations',
      'Supported sales coordination and proposal preparation',
      'Conducted market and customer research',
      'Assisted outreach and follow-up communication efforts',
      'Supported CRM and lead tracking processes',
      'Gained exposure to technology solution selling methodologies',
    ],
  },
  {
    id: 4,
    role: 'Usability Testing Analyst',
    duration: '1 Year 9 Months',
    company: 'UserTesting',
    location: 'Remote',
    period: 'October 2023 – June 2025',
    Icon: BarChart2,
    accent: '#C9A84C',
    highlights: [
      'Conducted website usability testing across multiple industries',
      'Evaluated mobile applications and digital interfaces',
      'Participated in moderated and unmoderated testing sessions',
      'Identified UX issues and improvement opportunities',
      'Documented user feedback and detailed observations',
      'Tested prototypes and live digital products',
      'Analyzed navigation flows and interaction patterns',
      'Delivered actionable recommendations to improve user experience',
    ],
  },
];

/* ── Variants ─────────────────────────────────────────────────────────── */

const headerStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const metricsStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24, filter: 'blur(5px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.82, ease: EASE },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const metricItem = {
  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.65, ease: EASE },
  },
};

/* ── Section ──────────────────────────────────────────────────────────── */

export default function Experience() {
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.88', 'end 0.18'],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      style={{
        background: '#060915',
        position: 'relative',
        overflow: 'hidden',
        padding: '130px 0 140px',
      }}
    >
      {/* Dot grid */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.022) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }} />

      {/* Ambient glows */}
      <div aria-hidden style={{
        position: 'absolute', top: '8%', right: '-6%',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.11) 0%, transparent 65%)',
        filter: 'blur(50px)', pointerEvents: 'none',
      }} />
      <div aria-hidden style={{
        position: 'absolute', bottom: '10%', left: '-6%',
        width: '440px', height: '440px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 65%)',
        filter: 'blur(50px)', pointerEvents: 'none',
      }} />

      {/* Edges */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)',
        pointerEvents: 'none',
      }} />
      <div aria-hidden style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1152px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

        {/* ── Section Header ────────────────────────────────────────────── */}
        <motion.div
          variants={headerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          style={{ textAlign: 'center', marginBottom: '52px' }}
        >
          <motion.div
            variants={fadeIn}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '20px' }}
          >
            <div style={{ width: '28px', height: '1.5px', background: '#C9A84C', borderRadius: '9999px' }} />
            <span style={{
              fontSize: '0.68rem', fontWeight: 500, color: '#C9A84C',
              letterSpacing: '0.22em', textTransform: 'uppercase',
            }}>
              Experience
            </span>
            <div style={{ width: '28px', height: '1.5px', background: '#C9A84C', borderRadius: '9999px' }} />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            style={{
              margin: '0 0 18px',
              fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)',
              fontWeight: 700, lineHeight: 1.15,
              letterSpacing: '-0.02em', color: '#fff',
            }}
          >
            Professional Experience{' '}
            <span style={{
              background: 'linear-gradient(135deg, #C9A84C 0%, rgba(201,168,76,0.6) 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              &amp; Career Journey
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            style={{
              margin: '0 auto',
              maxWidth: '580px', fontSize: '0.97rem',
              fontWeight: 300, color: '#8B9DC7', lineHeight: 1.78,
            }}
          >
            A journey spanning Human Resources, Recruitment, Business Systems, Digital
            Transformation, and User Experience Analysis across UAE-based and
            international environments.
          </motion.p>
        </motion.div>

        {/* ── Career Metrics Strip ───────────────────────────────────────── */}
        <motion.div
          variants={metricsStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="exp-metrics-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1px',
            background: 'rgba(255,255,255,0.06)',
            borderRadius: '16px',
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.07)',
            marginBottom: '80px',
          }}
        >
          {METRICS.map((m) => (
            <motion.div
              key={m.sub}
              variants={metricItem}
              style={{
                background: 'rgba(6,9,21,0.9)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                padding: '28px 20px',
                textAlign: 'center',
                transition: 'background 0.25s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(6,9,21,0.9)')}
            >
              <div style={{
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: '-0.02em',
                color: m.gold ? '#C9A84C' : '#ffffff',
                marginBottom: '8px',
                fontSize: m.value.length > 4 ? '1.15rem' : '1.8rem',
              }}>
                {m.value}
              </div>
              <div style={{
                fontSize: '0.68rem', fontWeight: 400,
                color: 'rgba(255,255,255,0.35)',
                letterSpacing: '0.1em', textTransform: 'uppercase',
                lineHeight: 1.4,
              }}>
                {m.sub}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Timeline ──────────────────────────────────────────────────── */}
        <div ref={timelineRef} style={{ position: 'relative' }}>

          {/* Track */}
          <div
            className="exp-line"
            style={{
              position: 'absolute',
              left: 'calc(50% - 1px)',
              top: '32px', bottom: '32px',
              width: '2px',
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '9999px',
              zIndex: 0,
            }}
          />

          {/* Animated fill */}
          <motion.div
            className="exp-line"
            style={{
              position: 'absolute',
              left: 'calc(50% - 1px)',
              top: '32px', bottom: '32px',
              width: '2px',
              background:
                'linear-gradient(to bottom, #7C3AED 0%, #9F68F5 30%, #C9A84C 70%, rgba(201,168,76,0.35) 100%)',
              borderRadius: '9999px',
              transformOrigin: 'top',
              scaleY,
              zIndex: 0,
            }}
          />

          {/* Entries */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {EXPERIENCES.map((exp, i) => (
              <TimelineRow
                key={exp.id}
                exp={exp}
                index={i}
                isLeft={i % 2 === 0}
                isLast={i === EXPERIENCES.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── TimelineRow ──────────────────────────────────────────────────────── */

function TimelineRow({ exp, index, isLeft, isLast }) {
  const accentRgb = rgb(exp.accent);

  return (
    <div
      className="exp-row"
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 80px 1fr',
        gridTemplateAreas: isLeft ? '"card dot empty"' : '"empty dot card"',
        alignItems: 'flex-start',
        paddingBottom: isLast ? 0 : '8px',
      }}
    >
      <ExpCard exp={exp} isLeft={isLeft} />

      <div
        className="exp-dot-col"
        style={{
          gridArea: 'dot',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: '26px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Connector line toward card */}
        <div
          className="exp-connector"
          style={{
            position: 'absolute',
            top: '35px',
            height: '1px',
            width: '50%',
            [isLeft ? 'right' : 'left']: '50%',
            background: `linear-gradient(to ${isLeft ? 'left' : 'right'}, rgba(${accentRgb},0.35), transparent)`,
          }}
        />
        <TimelineDot accent={exp.accent} index={index} />
      </div>

      <div className="exp-empty-slot" style={{ gridArea: 'empty' }} />
    </div>
  );
}

/* ── TimelineDot ──────────────────────────────────────────────────────── */

function TimelineDot({ accent, index }) {
  const accentRgb = rgb(accent);
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 + index * 0.06, duration: 0.42, ease: EASE }}
      style={{
        width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0,
        background: `rgba(${accentRgb},0.1)`,
        border: `2px solid rgba(${accentRgb},0.75)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 0 0 5px rgba(${accentRgb},0.08), 0 0 18px rgba(${accentRgb},0.4)`,
        position: 'relative', zIndex: 2,
      }}
    >
      <div style={{
        width: '7px', height: '7px', borderRadius: '50%',
        background: accent,
        boxShadow: `0 0 6px ${accent}`,
      }} />
    </motion.div>
  );
}

/* ── ExpCard ──────────────────────────────────────────────────────────── */

function ExpCard({ exp, isLeft }) {
  const { role, duration, company, location, period, concurrent, Icon, accent, highlights } = exp;
  const accentRgb = rgb(accent);

  const cardVariant = {
    hidden: { opacity: 0, x: isLeft ? -38 : 38, filter: 'blur(8px)' },
    visible: {
      opacity: 1, x: 0, filter: 'blur(0px)',
      transition: { duration: 0.88, ease: EASE },
    },
  };

  return (
    <motion.div
      variants={cardVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -5, transition: { duration: 0.28, ease: EASE } }}
      style={{
        gridArea: 'card',
        padding: '22px 24px',
        borderRadius: '16px',
        background: 'rgba(255,255,255,0.028)',
        border: '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `rgba(${accentRgb},0.32)`;
        e.currentTarget.style.background = 'rgba(255,255,255,0.048)';
        e.currentTarget.style.boxShadow = `0 12px 44px rgba(${accentRgb},0.15)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
        e.currentTarget.style.background = 'rgba(255,255,255,0.028)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Top accent stripe */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
        background: `linear-gradient(90deg, rgba(${accentRgb},0.85) 0%, rgba(${accentRgb},0.1) 100%)`,
        borderRadius: '16px 16px 0 0',
      }} />

      {/* Corner glow */}
      <div aria-hidden style={{
        position: 'absolute', top: 0,
        [isLeft ? 'right' : 'left']: 0,
        width: '130px', height: '90px', pointerEvents: 'none',
        background: `radial-gradient(circle at ${isLeft ? 'top right' : 'top left'}, rgba(${accentRgb},0.1) 0%, transparent 65%)`,
      }} />

      {/* ── Header row ─────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '14px' }}>
        <div style={{
          width: '38px', height: '38px', borderRadius: '9px', flexShrink: 0,
          background: `rgba(${accentRgb},0.1)`,
          border: `1px solid rgba(${accentRgb},0.22)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={16} color={accent} strokeWidth={1.7} />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <span style={{
            display: 'block',
            fontSize: '0.8rem', fontWeight: 500,
            color: accent, letterSpacing: '0.01em', marginBottom: '4px',
          }}>
            {company}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '5px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={11} strokeWidth={1.5} color="rgba(255,255,255,0.28)" />
              <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.28)' }}>{location}</span>
            </div>
            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.15)' }}>·</span>
            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.28)' }}>{period}</span>
          </div>
        </div>
      </div>

      {/* ── Role + Duration ────────────────────────────────────────────── */}
      <h3 style={{
        margin: '0 0 6px',
        fontSize: '1.05rem', fontWeight: 700, color: '#ffffff',
        letterSpacing: '-0.01em', lineHeight: 1.3,
      }}>
        {role}
      </h3>

      {/* Duration badge */}
      {duration && (
        <div style={{ marginBottom: concurrent ? '8px' : '14px' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center',
            fontSize: '0.62rem', fontWeight: 500,
            color: `rgba(${accentRgb},0.8)`,
            background: `rgba(${accentRgb},0.08)`,
            border: `1px solid rgba(${accentRgb},0.18)`,
            padding: '3px 9px', borderRadius: '4px',
            letterSpacing: '0.05em',
          }}>
            {duration}
          </span>
        </div>
      )}

      {/* Concurrent badge */}
      {concurrent && (
        <div style={{ marginBottom: '14px' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center',
            fontSize: '0.6rem', fontWeight: 500,
            color: 'rgba(201,168,76,0.85)',
            background: 'rgba(201,168,76,0.08)',
            border: '1px solid rgba(201,168,76,0.22)',
            padding: '3px 9px', borderRadius: '4px',
            letterSpacing: '0.08em', textTransform: 'uppercase',
          }}>
            Concurrent Role
          </span>
        </div>
      )}

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', marginBottom: '14px' }} />

      {/* ── Highlights ─────────────────────────────────────────────────── */}
      <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
        {highlights.map((h, i) => (
          <li
            key={i}
            style={{
              display: 'flex', alignItems: 'flex-start', gap: '9px',
              marginBottom: i < highlights.length - 1 ? '8px' : 0,
            }}
          >
            <div style={{
              width: '4px', height: '4px', borderRadius: '50%',
              background: accent, flexShrink: 0, marginTop: '8px',
              boxShadow: `0 0 4px rgba(${accentRgb},0.6)`,
            }} />
            <span style={{
              fontSize: '0.825rem', color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.55, fontWeight: 300,
            }}>
              {h}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
