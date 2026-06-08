import { motion } from 'framer-motion';
import { Users, UserCheck, Database, TrendingUp, Cpu, Zap } from 'lucide-react';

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
  hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.85, ease: EASE },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.65, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 22, filter: 'blur(7px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.78, ease: EASE },
  },
};

/* ── Data ─────────────────────────────────────────────────────────────── */

const CARDS = [
  {
    Icon: Users,
    title: 'HR Operations',
    desc: 'End-to-end HR processes, compliance, payroll validation, and lifecycle management across a 200+ employee workforce in the UAE.',
    chips: ['200+ Employees', 'UAE Market', 'Compliance', 'Payroll Validation'],
    accent: '#7C3AED',
    featured: true,
  },
  {
    Icon: UserCheck,
    title: 'Recruitment & Onboarding',
    chips: ['Talent Acquisition', 'Screening', 'Onboarding', 'Pipeline Mgmt'],
    accent: '#C9A84C',
  },
  {
    Icon: Database,
    title: 'Oracle ERP & HRIS',
    chips: ['Oracle ERP', 'HRIS Platforms', 'Data Reporting', 'System Admin'],
    accent: '#60A5FA',
  },
  {
    Icon: TrendingUp,
    title: 'Process Improvement',
    chips: ['Workflow Design', 'Automation', 'Digital Transform', 'Analytics'],
    accent: '#C9A84C',
  },
  {
    Icon: Cpu,
    title: 'CS Foundation',
    chips: ['Systems Thinking', 'Data Structures', 'Tech Integration', 'Algorithms'],
    accent: '#7C3AED',
  },
  {
    Icon: Zap,
    title: 'AI & Automation',
    desc: 'Leveraging modern AI tools, automation workflows, and productivity technologies to streamline business processes and improve operational efficiency.',
    chips: ['Claude Code', 'ChatGPT', 'Codex', 'GitHub Copilot', 'Prompt Engineering', 'AI Productivity', 'Workflow Automation', 'Vibe Coding'],
    accent: '#60A5FA',
    featured: true,
  },
];

const METRICS = [
  { value: '200+',         label: 'Employees Supported', gold: true  },
  { value: 'Oracle ERP',   label: 'HRIS Exposure',       gold: false },
  { value: 'UAE',          label: 'HR Operations',        gold: true  },
  { value: 'AI & Digital', label: 'Tools & Automation',  gold: false },
];

/* ── Main Section ─────────────────────────────────────────────────────── */

export default function About() {
  return (
    <section
      id="about"
      style={{
        background: '#060915',
        position: 'relative',
        overflow: 'hidden',
        padding: '130px 0 140px',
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
        position: 'absolute', top: '-5%', left: '-8%',
        width: '520px', height: '520px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.13) 0%, transparent 65%)',
        filter: 'blur(50px)', pointerEvents: 'none',
      }} />
      <div aria-hidden style={{
        position: 'absolute', bottom: '0%', right: '-5%',
        width: '460px', height: '460px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.09) 0%, transparent 65%)',
        filter: 'blur(50px)', pointerEvents: 'none',
      }} />

      {/* Top edge */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)',
        pointerEvents: 'none',
      }} />

      {/* ── Layout ──────────────────────────────────────────────────────── */}
      <div style={{ maxWidth: '1152px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
        <div
          className="about-grid"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}
        >

          {/* ── LEFT: Bento Card Stack ───────────────────────────────────── */}
          <motion.div
            className="bento-grid"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}
          >
            {CARDS.map((card) => (
              <SkillCard key={card.title} {...card} />
            ))}
          </motion.div>

          {/* ── RIGHT: Content ───────────────────────────────────────────── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            {/* Label */}
            <motion.div
              variants={fadeIn}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '22px' }}
            >
              <div style={{ width: '28px', height: '1.5px', background: '#C9A84C', borderRadius: '9999px' }} />
              <span style={{
                fontSize: '0.68rem', fontWeight: 500, color: '#C9A84C',
                letterSpacing: '0.22em', textTransform: 'uppercase',
              }}>
                About Me
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={fadeUp}
              style={{
                margin: '0 0 28px',
                fontSize: 'clamp(1.85rem, 3.2vw, 2.6rem)',
                fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.02em', color: '#ffffff',
              }}
            >
              Bridging People Operations{' '}
              <span style={{
                background: 'linear-gradient(135deg, #C9A84C 0%, rgba(201,168,76,0.62) 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                &amp; Technology
              </span>
            </motion.h2>

            {/* Paragraphs */}
            {[
              'HR Executive with hands-on experience managing end-to-end HR operations for a 200+ employee workforce in the UAE — spanning talent acquisition, onboarding, employee lifecycle management, payroll validation, performance processes, and compliance.',
              'A Computer Science background is my differentiator. I bring a systems-thinking approach to people operations: managing Oracle ERP and HRIS platforms, building reporting structures, and integrating AI-powered tools — ChatGPT, Claude, GitHub Copilot — into daily HR and business workflows.',
              'I am driven by process efficiency and technology-led improvement. Whether automating repetitive HR tasks, improving data accuracy across systems, or identifying where AI can reduce operational friction — I look for ways to make teams smarter and workplaces more effective.',
            ].map((text, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                style={{
                  margin: `0 0 ${i < 2 ? '16px' : '0'}`,
                  color: '#8B9DC7', fontSize: '0.96rem',
                  lineHeight: 1.88, fontWeight: 300,
                }}
              >
                {text}
              </motion.p>
            ))}

            {/* Divider */}
            <motion.div
              variants={fadeIn}
              style={{
                height: '1px', margin: '38px 0',
                background: 'linear-gradient(90deg, rgba(124,58,237,0.5), rgba(201,168,76,0.35), transparent)',
              }}
            />

            {/* Metrics */}
            <motion.div
              variants={stagger}
              style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                borderLeft: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {METRICS.map((m) => (
                <motion.div
                  key={m.label}
                  variants={fadeUp}
                  style={{
                    padding: '22px 20px',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    borderRight: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div style={{
                    fontWeight: 700, lineHeight: 1,
                    color: m.gold ? '#C9A84C' : '#ffffff',
                    fontSize: m.value.length > 5 ? '1.05rem' : '1.55rem',
                    letterSpacing: m.value.length > 5 ? '-0.01em' : '-0.02em',
                    marginBottom: '6px',
                  }}>
                    {m.value}
                  </div>
                  <div style={{
                    fontSize: '0.69rem', fontWeight: 400,
                    color: 'rgba(255,255,255,0.35)',
                    letterSpacing: '0.09em', textTransform: 'uppercase',
                  }}>
                    {m.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </motion.div>
        </div>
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

/* ── SkillCard ────────────────────────────────────────────────────────── */

function SkillCard({ Icon, title, desc, chips, accent, featured }) {
  const accentRgb = rgb(accent);

  return (
    <motion.div
      variants={cardAnim}
      whileHover={{ y: -4, transition: { duration: 0.26, ease: EASE } }}
      style={{
        gridColumn: featured ? '1 / -1' : undefined,
        padding: featured ? '22px 24px' : '18px',
        borderRadius: '14px',
        background: 'rgba(255,255,255,0.028)',
        border: '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        cursor: 'default',
        overflow: 'hidden',
        position: 'relative',
        display: featured ? 'flex' : 'block',
        alignItems: featured ? 'flex-start' : undefined,
        gap: featured ? '20px' : undefined,
        transition: 'border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `rgba(${accentRgb},0.32)`;
        e.currentTarget.style.background = 'rgba(255,255,255,0.052)';
        e.currentTarget.style.boxShadow = `0 10px 36px rgba(${accentRgb},0.14)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
        e.currentTarget.style.background = 'rgba(255,255,255,0.028)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Corner accent glow */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, right: 0,
        width: '80px', height: '80px', pointerEvents: 'none',
        background: `radial-gradient(circle at top right, rgba(${accentRgb},0.09) 0%, transparent 65%)`,
      }} />

      {/* Icon box */}
      <div style={{
        flexShrink: 0,
        width: featured ? '42px' : '36px',
        height: featured ? '42px' : '36px',
        borderRadius: '10px',
        background: `rgba(${accentRgb},0.1)`,
        border: `1px solid rgba(${accentRgb},0.22)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: featured ? undefined : '14px',
      }}>
        <Icon size={featured ? 19 : 16} color={accent} strokeWidth={1.7} />
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: featured ? '0.92rem' : '0.8rem',
          fontWeight: 600, color: '#ffffff',
          letterSpacing: '0.01em',
          marginBottom: featured ? '8px' : '10px',
        }}>
          {title}
        </div>

        {featured && desc && (
          <div style={{
            fontSize: '0.78rem', color: 'rgba(255,255,255,0.42)',
            lineHeight: 1.65, marginBottom: '14px', fontWeight: 300,
          }}>
            {desc}
          </div>
        )}

        {/* Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {chips.map((chip) => (
            <span key={chip} style={{
              display: 'inline-block',
              fontSize: '0.6rem', fontWeight: 500,
              color: 'rgba(255,255,255,0.38)',
              background: 'rgba(255,255,255,0.055)',
              border: '1px solid rgba(255,255,255,0.08)',
              padding: '2px 7px', borderRadius: '4px',
              letterSpacing: '0.03em', whiteSpace: 'nowrap',
            }}>
              {chip}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
