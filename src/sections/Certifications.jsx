import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Cpu, BarChart2, ChevronDown, ExternalLink } from 'lucide-react';

/* ── Utilities ────────────────────────────────────────────────────────── */

function rgb(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ].join(',');
}

/* ── Variants ─────────────────────────────────────────────────────────── */

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.82, ease: EASE } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 22, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.72, ease: EASE } },
};

/* ── Data ─────────────────────────────────────────────────────────────── */

const FOCUSED_DOMAINS = [
  { label: 'Human Resources',      accent: '#C9A84C' },
  { label: 'Artificial Intelligence', accent: '#7C3AED' },
  { label: 'Business Analysis',    accent: '#60A5FA' },
  { label: 'Cloud Technology',     accent: '#34D399' },
];

const CATEGORIES = [
  {
    id: 'hr',
    label: 'Human Resources',
    Icon: Users,
    accent: '#C9A84C',
    certs: [
      {
        title: 'HRCI Human Resource Associate',
        issuer: 'Coursera / HRCI',
        initials: 'HR',
        issuerColor: '#C9A84C',
        date: 'May 2026',
        certUrl: '#',
        description:
          'Comprehensive certification aligned with HRCI\'s professional competency framework, validating expertise across all core HR domains. Builds practical capability in talent management, compensation structures, and regulatory compliance.',
        modules: [
          'Talent Acquisition & Recruitment',
          'Learning & Development Strategies',
          'Compensation & Benefits Design',
          'Employee Relations Management',
          'Compliance & Risk Management',
          'HR Strategy & Planning',
          'Performance Management Systems',
          'HR Data & Analytics',
        ],
        skills: ['Talent Acquisition', 'Learning & Development', 'Compensation & Benefits', 'Employee Relations', 'Compliance & Risk Management'],
      },
      {
        title: 'Human Resource Management: HR for People Managers',
        issuer: 'University of Minnesota / Coursera',
        initials: 'CO',
        issuerColor: '#0056D2',
        date: 'May 2026',
        certUrl: '#',
        description:
          'University-level HR management program from the University of Minnesota covering the full employee lifecycle from recruitment through performance management. Develops critical people management skills essential for HR professionals and team leaders.',
        modules: [
          'Recruiting & Talent Acquisition',
          'Structured Hiring Processes',
          'Employee Onboarding Design',
          'Performance Management Frameworks',
          'Employee Compensation Strategy',
          'Feedback & Coaching Techniques',
          'HR Legal Compliance',
          'Team Leadership & People Strategy',
        ],
        skills: ['Recruiting & Hiring', 'Employee Performance Management', 'Employee Compensation', 'HR Strategy', 'People Management'],
      },
      {
        title: 'Human Resources Foundations',
        issuer: 'CIPD + LinkedIn Learning',
        initials: 'CI',
        issuerColor: '#00B578',
        date: 'Dec 2025',
        certUrl: '#',
        description:
          'Foundational HR certification from CIPD, the world\'s leading professional body for HR and people development. Establishes core understanding of HR principles, performance frameworks, and employee learning practices.',
        modules: [
          'HR Principles & Practices',
          'Workforce Planning Fundamentals',
          'Performance Management Frameworks',
          'Employee Learning & Development',
          'HR Policy Development',
          'Employment Law Basics',
          'Employee Engagement Strategies',
          'HR Reporting & Metrics',
        ],
        skills: ['Human Resources', 'Performance Management', 'Employee Learning & Development'],
      },
    ],
  },
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    Icon: Cpu,
    accent: '#7C3AED',
    certs: [
      {
        title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
        issuer: 'Oracle University',
        initials: 'OCI',
        issuerColor: '#C74634',
        date: 'Nov 2025',
        certUrl: '#',
        description:
          'Industry-recognized Oracle certification validating foundational knowledge of AI, machine learning, and generative AI on Oracle Cloud Infrastructure. Demonstrates competency in applying cloud AI services and understanding responsible AI principles.',
        modules: [
          'AI Fundamentals & Concepts',
          'Machine Learning Principles',
          'Deep Learning Basics',
          'Generative AI Foundations',
          'OCI AI & ML Services',
          'Natural Language Processing',
          'Computer Vision Concepts',
          'Responsible AI & Ethics',
        ],
        skills: ['AI Fundamentals', 'Machine Learning Concepts', 'Oracle Cloud AI Services', 'Generative AI Foundations'],
      },
      {
        title: 'GenAI Essentials',
        issuer: 'Great Learning',
        initials: 'GL',
        issuerColor: '#3AB4F2',
        date: 'Dec 2025',
        certUrl: '#',
        description:
          'Practical generative AI certification equipping professionals with hands-on skills in prompt engineering and AI productivity tools. Prepares participants to leverage AI-powered solutions effectively in modern workplace environments.',
        modules: [
          'Introduction to Generative AI',
          'Large Language Models (LLMs)',
          'Prompt Engineering Techniques',
          'AI Image & Content Generation',
          'AI Tools for Productivity',
          'ChatGPT & AI Assistants',
          'AI in the Workplace',
          'Ethical Use of Generative AI',
        ],
        skills: ['Generative AI', 'Prompt Engineering', 'AI Applications', 'AI Productivity'],
      },
      {
        title: 'Human Skills in the Age of AI',
        issuer: 'Microsoft + LinkedIn Learning',
        initials: 'MS',
        issuerColor: '#00A4EF',
        date: 'Dec 2025',
        certUrl: '#',
        description:
          'Microsoft-backed certification addressing the human competencies that remain essential as AI reshapes the workplace. Explores how professionals can collaborate with AI systems and lead teams effectively in an AI-augmented future.',
        modules: [
          "AI's Impact on the Workplace",
          'Human-AI Collaboration',
          'Critical Thinking & Problem Solving',
          'Emotional Intelligence in the AI Era',
          'Adaptability & Learning Agility',
          'Communication in AI Environments',
          'AI Ethics & Responsible Use',
          'Future-of-Work Leadership',
        ],
        skills: ['AI for Business', 'AI Productivity', 'Interpersonal Skills', 'Future of Work'],
      },
    ],
  },
  {
    id: 'ba',
    label: 'Business Analysis',
    Icon: BarChart2,
    accent: '#60A5FA',
    certs: [
      {
        title: 'Career Essentials in Business Analysis',
        issuer: 'Microsoft + LinkedIn Learning',
        initials: 'MS',
        issuerColor: '#00A4EF',
        date: 'Dec 2025',
        certUrl: '#',
        description:
          "Microsoft's career essentials program providing a structured introduction to business analysis methodologies, stakeholder management, and requirements engineering. Bridges business strategy with technical implementation through practical BA frameworks.",
        modules: [
          'Business Analysis Fundamentals',
          'Requirements Elicitation & Gathering',
          'Stakeholder Management',
          'Process Modeling & Mapping',
          'Use Cases & User Stories',
          'Data Analysis for Business',
          'Solution Assessment & Validation',
          'Project Management Basics',
        ],
        skills: ['Requirements Gathering', 'Business Analysis', 'Project Management', 'Process Improvement'],
      },
    ],
  },
];

/* ── Main Section ─────────────────────────────────────────────────────── */

export default function Certifications() {
  return (
    <section
      id="certifications"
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
        position: 'absolute', top: '-6%', left: '-5%', width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.1) 0%, transparent 65%)',
        filter: 'blur(55px)', pointerEvents: 'none',
      }} />
      <div aria-hidden style={{
        position: 'absolute', bottom: '0%', right: '-6%', width: '460px', height: '460px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.09) 0%, transparent 65%)',
        filter: 'blur(55px)', pointerEvents: 'none',
      }} />
      <div aria-hidden style={{
        position: 'absolute', top: '45%', right: '8%', width: '320px', height: '320px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(96,165,250,0.07) 0%, transparent 65%)',
        filter: 'blur(50px)', pointerEvents: 'none',
      }} />

      {/* Top edge */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1152px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

        {/* ── Section header ───────────────────────────────────────────── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <motion.div variants={fadeIn} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '20px' }}>
            <div style={{ width: '28px', height: '1.5px', background: '#C9A84C', borderRadius: '9999px' }} />
            <span style={{ fontSize: '0.68rem', fontWeight: 500, color: '#C9A84C', letterSpacing: '0.22em', textTransform: 'uppercase' }}>
              Certifications
            </span>
            <div style={{ width: '28px', height: '1.5px', background: '#C9A84C', borderRadius: '9999px' }} />
          </motion.div>

          <motion.h2 variants={fadeUp} style={{
            margin: '0 0 18px',
            fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)',
            fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.022em', color: '#ffffff',
          }}>
            Verified{' '}
            <span style={{
              background: 'linear-gradient(135deg, #C9A84C 0%, rgba(201,168,76,0.65) 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Credentials
            </span>
          </motion.h2>

          <motion.p variants={fadeUp} style={{
            margin: '0 auto', maxWidth: '540px',
            color: 'rgba(255,255,255,0.38)', fontSize: '0.94rem', lineHeight: 1.75, fontWeight: 300,
          }}>
            Industry-recognized certifications spanning human resources, artificial intelligence, cloud infrastructure, and business analysis.
          </motion.p>
        </motion.div>

        {/* ── Summary block ───────────────────────────────────────────── */}
        <SummaryBlock />

        {/* ── Category sections ───────────────────────────────────────── */}
        {CATEGORIES.map((cat) => (
          <CategorySection key={cat.id} category={cat} />
        ))}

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

/* ── SummaryBlock ─────────────────────────────────────────────────────── */

function SummaryBlock() {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className="cert-summary"
      style={{
        display: 'grid',
        gridTemplateColumns: 'auto 1fr',
        overflow: 'hidden',
        borderRadius: '20px',
        border: '1px solid rgba(255,255,255,0.07)',
        background: 'rgba(255,255,255,0.024)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        marginBottom: '76px',
        position: 'relative',
      }}
    >
      {/* Decorative sweep */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'linear-gradient(110deg, rgba(201,168,76,0.05) 0%, transparent 40%)',
      }} />

      {/* ── Left: counter ── */}
      <div
        className="cert-num"
        style={{
          padding: '40px 48px',
          borderRight: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          minWidth: '140px', position: 'relative', zIndex: 1,
        }}
      >
        <div style={{
          fontSize: '5.2rem', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.05em',
          background: 'linear-gradient(135deg, #C9A84C 0%, rgba(201,168,76,0.55) 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>
          7
        </div>
        <div style={{
          marginTop: '10px', fontSize: '0.58rem', fontWeight: 600,
          color: 'rgba(255,255,255,0.28)', letterSpacing: '0.18em', textTransform: 'uppercase',
          textAlign: 'center', lineHeight: 1.6,
        }}>
          Professional<br />Certifications
        </div>
      </div>

      {/* ── Right: description + domains ── */}
      <div className="cert-desc" style={{ padding: '40px 44px', position: 'relative', zIndex: 1 }}>
        <div style={{
          fontSize: 'clamp(1.05rem, 1.8vw, 1.4rem)',
          fontWeight: 700, color: '#ffffff', marginBottom: '6px', letterSpacing: '-0.015em',
        }}>
          7 Certifications Completed
        </div>
        <div style={{
          fontSize: '0.86rem', color: 'rgba(255,255,255,0.38)',
          lineHeight: 1.65, fontWeight: 300, marginBottom: '24px',
        }}>
          Focused across industry-recognized programs in HR, AI, cloud technology, and business analysis.
        </div>

        {/* Domain pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
          {FOCUSED_DOMAINS.map(({ label, accent }) => {
            const ar = rgb(accent);
            return (
              <span key={label} style={{
                padding: '4px 12px', borderRadius: '9999px',
                background: `rgba(${ar},0.09)`, border: `1px solid rgba(${ar},0.22)`,
                fontSize: '0.68rem', fontWeight: 500, color: accent, letterSpacing: '0.05em',
              }}>
                {label}
              </span>
            );
          })}
        </div>

        {/* Mini stats */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, auto)',
          width: 'fit-content',
          gap: '1px', background: 'rgba(255,255,255,0.06)',
          borderRadius: '10px', overflow: 'hidden',
        }}>
          {[
            { value: '3', label: 'Categories' },
            { value: '2025–2026', label: 'Period' },
            { value: 'Verified', label: 'Status' },
          ].map(({ value, label }) => (
            <div key={label} style={{ padding: '11px 18px', background: '#060915' }}>
              <div style={{
                fontSize: value.length > 6 ? '0.7rem' : '0.88rem',
                fontWeight: 700, color: '#ffffff', marginBottom: '3px', letterSpacing: '-0.01em',
              }}>
                {value}
              </div>
              <div style={{ fontSize: '0.56rem', color: 'rgba(255,255,255,0.28)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ── CategorySection ──────────────────────────────────────────────────── */

function CategorySection({ category }) {
  const { label, Icon, accent, certs } = category;
  const accentRgb = rgb(accent);

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      style={{ marginBottom: '56px' }}
    >
      {/* Category header */}
      <motion.div
        variants={fadeIn}
        style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}
      >
        <div style={{
          width: '36px', height: '36px', borderRadius: '9px', flexShrink: 0,
          background: `rgba(${accentRgb},0.1)`, border: `1px solid rgba(${accentRgb},0.22)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={16} color={accent} strokeWidth={1.7} />
        </div>

        <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#ffffff', letterSpacing: '-0.01em' }}>
          {label}
        </h3>

        <span style={{
          padding: '2px 10px', borderRadius: '9999px',
          background: `rgba(${accentRgb},0.1)`, border: `1px solid rgba(${accentRgb},0.2)`,
          fontSize: '0.62rem', fontWeight: 600, color: accent, letterSpacing: '0.06em',
        }}>
          {certs.length} {certs.length === 1 ? 'Certification' : 'Certifications'}
        </span>

        <div style={{
          flex: 1, height: '1px',
          background: `linear-gradient(90deg, rgba(${accentRgb},0.35), transparent)`,
        }} />
      </motion.div>

      {/* Cards grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '16px',
        alignItems: 'start',
      }}>
        {certs.map((cert) => (
          <CertCard key={cert.title} cert={cert} accent={accent} />
        ))}
      </div>
    </motion.div>
  );
}

/* ── CertCard ─────────────────────────────────────────────────────────── */

function CertCard({ cert, accent }) {
  const { title, issuer, initials, issuerColor, date, certUrl, description, modules, skills } = cert;
  const accentRgb = rgb(accent);
  const issuerRgb = rgb(issuerColor);
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      variants={cardAnim}
      style={{
        borderRadius: '16px',
        background: hovered ? 'rgba(255,255,255,0.044)' : 'rgba(255,255,255,0.026)',
        border: `1px solid ${hovered ? `rgba(${accentRgb},0.32)` : 'rgba(255,255,255,0.07)'}`,
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        boxShadow: hovered ? `0 16px 48px rgba(${accentRgb},0.15)` : 'none',
        transition: 'border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Corner glow */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, right: 0, width: '100px', height: '100px',
        background: `radial-gradient(circle at top right, rgba(${accentRgb},${hovered ? 0.14 : 0.06}) 0%, transparent 65%)`,
        pointerEvents: 'none', transition: 'background 0.25s ease',
      }} />

      {/* ── Always-visible compact section ── */}
      <div style={{ padding: '20px 20px 0' }}>

        {/* Top row: issuer badge + date */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
            {/* Issuer badge with brand color */}
            <div style={{
              width: '46px', height: '46px', borderRadius: '12px', flexShrink: 0,
              background: `rgba(${issuerRgb},0.12)`,
              border: `1px solid rgba(${issuerRgb},0.28)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: initials.length > 2 ? '0.46rem' : initials.length === 2 ? '0.64rem' : '0.56rem',
              fontWeight: 800, color: issuerColor, letterSpacing: '0.02em',
              boxShadow: `0 0 18px rgba(${issuerRgb},0.16)`,
            }}>
              {initials}
            </div>

            {/* Issuer name */}
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.36)', fontWeight: 400, lineHeight: 1.35 }}>
              {issuer}
            </div>
          </div>

          {/* Date */}
          <span style={{
            flexShrink: 0,
            padding: '3px 9px', borderRadius: '9999px',
            background: `rgba(${accentRgb},0.07)`, border: `1px solid rgba(${accentRgb},0.16)`,
            fontSize: '0.58rem', fontWeight: 500, color: accent,
            letterSpacing: '0.06em', whiteSpace: 'nowrap',
          }}>
            {date}
          </span>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.055)', marginBottom: '14px' }} />

        {/* Cert title */}
        <div style={{
          fontSize: '0.9rem', fontWeight: 600, color: '#ffffff',
          lineHeight: 1.45, letterSpacing: '-0.005em', marginBottom: '14px',
        }}>
          {title}
        </div>

        {/* Skills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '16px' }}>
          {skills.map((skill) => (
            <span key={skill} style={{
              fontSize: '0.6rem', fontWeight: 500,
              color: `rgba(${accentRgb},0.85)`,
              background: `rgba(${accentRgb},0.08)`,
              border: `1px solid rgba(${accentRgb},0.15)`,
              padding: '2px 7px', borderRadius: '4px',
              letterSpacing: '0.03em', whiteSpace: 'nowrap',
            }}>
              {skill}
            </span>
          ))}
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded((e) => !e)}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
            padding: '9px', marginBottom: '0',
            borderRadius: '8px',
            background: expanded ? `rgba(${accentRgb},0.08)` : 'rgba(255,255,255,0.04)',
            border: `1px solid ${expanded ? `rgba(${accentRgb},0.2)` : 'rgba(255,255,255,0.07)'}`,
            color: expanded ? accent : 'rgba(255,255,255,0.4)',
            fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.06em',
            cursor: 'pointer',
            transition: 'background 0.22s ease, border-color 0.22s ease, color 0.22s ease',
          }}
        >
          <span>{expanded ? 'Hide Details' : 'Show Details'}</span>
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            style={{ display: 'flex' }}
          >
            <ChevronDown size={13} strokeWidth={2.2} />
          </motion.span>
        </button>
      </div>

      {/* ── Expandable section ── */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="expanded"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: EASE }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '0 20px 20px', marginTop: '16px' }}>
              {/* Top hairline */}
              <div style={{ height: '1px', background: `linear-gradient(90deg, rgba(${accentRgb},0.3), transparent)`, marginBottom: '16px' }} />

              {/* Description */}
              <p style={{
                margin: '0 0 18px',
                fontSize: '0.8rem', color: 'rgba(255,255,255,0.48)',
                lineHeight: 1.8, fontWeight: 300,
              }}>
                {description}
              </p>

              {/* Modules label */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px',
              }}>
                <div style={{ width: '16px', height: '1.5px', background: accent, borderRadius: '9999px' }} />
                <span style={{
                  fontSize: '0.6rem', fontWeight: 600, color: accent,
                  letterSpacing: '0.16em', textTransform: 'uppercase',
                }}>
                  Key Modules
                </span>
              </div>

              {/* Modules list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px' }}>
                {modules.map((mod) => (
                  <div key={mod} style={{ display: 'flex', gap: '9px', alignItems: 'flex-start' }}>
                    <span style={{
                      flexShrink: 0, marginTop: '3px',
                      fontSize: '0.7rem', color: accent, fontWeight: 700, lineHeight: 1,
                    }}>
                      ✓
                    </span>
                    <span style={{
                      fontSize: '0.77rem', color: 'rgba(255,255,255,0.55)',
                      lineHeight: 1.5, fontWeight: 300,
                    }}>
                      {mod}
                    </span>
                  </div>
                ))}
              </div>

              {/* View Certificate CTA */}
              <motion.a
                href={certUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '7px',
                  padding: '0.55rem 1.1rem',
                  borderRadius: '8px',
                  background: `linear-gradient(135deg, rgba(${accentRgb},0.18) 0%, rgba(${accentRgb},0.08) 100%)`,
                  border: `1px solid rgba(${accentRgb},0.3)`,
                  color: accent,
                  fontSize: '0.74rem', fontWeight: 500,
                  letterSpacing: '0.04em', textDecoration: 'none',
                  transition: 'box-shadow 0.22s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 20px rgba(${accentRgb},0.25)`; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; }}
              >
                <ExternalLink size={12} strokeWidth={2.2} />
                View Certificate
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom padding when collapsed */}
      {!expanded && <div style={{ height: '20px' }} />}
    </motion.div>
  );
}
