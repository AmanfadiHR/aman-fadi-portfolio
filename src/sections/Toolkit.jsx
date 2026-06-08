import { motion } from 'framer-motion';
import {
  Users, UserCheck, Database, TrendingUp, Cpu, Zap, BarChart2,
  Layout, CreditCard, Shield, UserPlus, Activity,
  MessageSquare, Terminal, GitBranch, Search, Settings,
  Code, Layers, FileText, Server, Globe, GitMerge,
} from 'lucide-react';

/* ── Utilities ─────────────────────────────────────────────────────────── */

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
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.82, ease: EASE } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.06 } },
};

const panelAnim = {
  hidden: { opacity: 0, y: 26, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.78, ease: EASE } },
};

const tileAnim = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

const tileStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.1 } },
};

/* ── Data ──────────────────────────────────────────────────────────────── */

const CATEGORIES = [
  {
    id: 'hr',
    label: 'HR Technology',
    accent: '#C9A84C',
    Icon: Users,
    summary: 'Enterprise HR platforms, systems & operational workflows',
    tools: [
      { Icon: Database,  name: 'Oracle ERP',              desc: 'Enterprise resource & HR module management'    },
      { Icon: Layout,    name: 'HRIS Platforms',          desc: 'Employee data, records & HR workflows'          },
      { Icon: UserCheck, name: 'Recruitment Systems',     desc: 'ATS & candidate pipeline management'            },
      { Icon: CreditCard,name: 'Payroll & WPS',           desc: 'Payroll processing & UAE WPS compliance'        },
      { Icon: Activity,  name: 'Employee Lifecycle',      desc: 'End-to-end employee journey management'         },
      { Icon: Shield,    name: 'Compliance Tracking',     desc: 'UAE labour law & regulatory adherence'          },
      { Icon: UserPlus,  name: 'Onboarding Processes',    desc: 'Structured new hire integration programs'       },
      { Icon: BarChart2, name: 'Reporting & KPI Monitoring', desc: 'Workforce metrics & performance analytics'  },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Productivity',
    accent: '#7C3AED',
    Icon: Zap,
    summary: 'AI tools & automation workflows for business efficiency',
    tools: [
      { Icon: MessageSquare, name: 'ChatGPT',               desc: 'AI writing, research & decision support'        },
      { Icon: Terminal,      name: 'Claude Code',            desc: 'Advanced AI assistance & task automation'       },
      { Icon: GitBranch,     name: 'GitHub Copilot',         desc: 'AI code suggestions & productivity boost'       },
      { Icon: Zap,           name: 'Prompt Engineering',     desc: 'Crafting effective prompts for business tasks'  },
      { Icon: Search,        name: 'AI Research',            desc: 'AI-driven market & talent intelligence'         },
      { Icon: Settings,      name: 'Workflow Automation',    desc: 'Automating repetitive business processes'       },
      { Icon: Cpu,           name: 'AI Productivity Tools',  desc: 'Integrating AI into daily work processes'       },
      { Icon: TrendingUp,    name: 'Business Enhancement',   desc: 'Technology-led process improvement'             },
    ],
  },
  {
    id: 'tech',
    label: 'Technical Skills',
    accent: '#60A5FA',
    Icon: Layers,
    summary: 'Core technical competencies from a Computer Science background',
    tools: [
      { Icon: GitMerge,  name: 'Git',             desc: 'Version control & collaborative workflows' },
      { Icon: Code,      name: 'GitHub',           desc: 'Repository management & project hosting'   },
      { Icon: Layers,    name: 'React',            desc: 'Modern web interface development'           },
      { Icon: FileText,  name: 'JavaScript',       desc: 'Dynamic scripting & web applications'      },
      { Icon: Server,    name: 'Firebase',         desc: 'Cloud database & backend services'          },
      { Icon: Database,  name: 'SQL',              desc: 'Database queries & data management'         },
      { Icon: BarChart2, name: 'Data Analytics',   desc: 'HR data analysis & workforce insights'      },
      { Icon: Globe,     name: 'API Integration',  desc: 'System connectivity & data automation'      },
    ],
  },
];

const PILLARS = [
  { Icon: Users,       label: 'HR Operations'       },
  { Icon: Cpu,         label: 'Technology'           },
  { Icon: Zap,         label: 'AI & Automation'      },
  { Icon: TrendingUp,  label: 'Process Improvement'  },
];

/* ── Main Section ──────────────────────────────────────────────────────── */

export default function Toolkit() {
  return (
    <section
      id="toolkit"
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
        position: 'absolute', top: '-5%', right: '-5%',
        width: '520px', height: '520px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.11) 0%, transparent 65%)',
        filter: 'blur(55px)', pointerEvents: 'none',
      }} />
      <div aria-hidden style={{
        position: 'absolute', bottom: '5%', left: '-6%',
        width: '480px', height: '480px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.09) 0%, transparent 65%)',
        filter: 'blur(55px)', pointerEvents: 'none',
      }} />

      {/* Top + bottom edges */}
      {['top', 'bottom'].map((pos) => (
        <div key={pos} aria-hidden style={{
          position: 'absolute', [pos]: 0, left: 0, right: 0, height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)',
          pointerEvents: 'none',
        }} />
      ))}

      <div style={{ maxWidth: '1152px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

        {/* ── Section Header ───────────────────────────────────────────── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 52px' }}
        >
          {/* Label */}
          <motion.div
            variants={fadeIn}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '20px' }}
          >
            <div style={{ width: '28px', height: '1.5px', background: '#C9A84C', borderRadius: '9999px' }} />
            <span style={{
              fontSize: '0.68rem', fontWeight: 500, color: '#C9A84C',
              letterSpacing: '0.22em', textTransform: 'uppercase',
            }}>
              Technical Expertise
            </span>
            <div style={{ width: '28px', height: '1.5px', background: '#C9A84C', borderRadius: '9999px' }} />
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            style={{
              margin: '0 0 20px',
              fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
              fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.025em', color: '#ffffff',
            }}
          >
            Technology &amp;{' '}
            <span style={{
              background: 'linear-gradient(135deg, #7C3AED 0%, #60A5FA 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              AI Toolkit
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p variants={fadeUp} style={{
            margin: 0, fontSize: '0.96rem', color: 'rgba(255,255,255,0.42)',
            lineHeight: 1.8, fontWeight: 300,
          }}>
            Leveraging technology, AI tools, and digital systems to enhance HR operations,
            recruitment, productivity, and business processes.
          </motion.p>
        </motion.div>

        {/* ── Professional Summary Card ─────────────────────────────────── */}
        <SummaryCard />

        {/* ── Category Grid ────────────────────────────────────────────── */}
        <motion.div
          className="toolkit-grid"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}
        >
          {CATEGORIES.map((cat) => (
            <CategoryPanel key={cat.id} {...cat} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}

/* ── SummaryCard ───────────────────────────────────────────────────────── */

function SummaryCard() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={fadeUp}
      className="toolkit-summary"
      style={{
        marginBottom: '20px',
        padding: '30px 36px',
        borderRadius: '16px',
        background: 'rgba(255,255,255,0.026)',
        border: '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderLeft: '3px solid #C9A84C',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        gap: '40px',
        alignItems: 'flex-start',
      }}
    >
      {/* Subtle corner glow */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, right: 0, width: '240px', height: '100%',
        background: 'radial-gradient(ellipse at top right, rgba(124,58,237,0.07) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      {/* Quote — left */}
      <div style={{ flex: 1 }}>
        <div style={{
          fontSize: '0.62rem', fontWeight: 500, color: 'rgba(201,168,76,0.7)',
          letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '14px',
        }}>
          Professional Philosophy
        </div>
        <p style={{
          margin: 0, fontSize: '0.96rem', color: 'rgba(255,255,255,0.62)',
          lineHeight: 1.88, fontWeight: 300,
        }}>
          "Combining HR expertise with a Computer Science background allows me to bridge
          people operations and technology. I use modern AI tools, HR systems, automation,
          and digital platforms to improve efficiency, support decision-making, and
          enhance employee experiences."
        </p>
      </div>

      {/* Divider */}
      <div aria-hidden className="summary-divider" style={{
        width: '1px', alignSelf: 'stretch', flexShrink: 0,
        background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.07) 25%, rgba(255,255,255,0.07) 75%, transparent)',
      }} />

      {/* Pillars — right */}
      <div className="summary-pillars" style={{ display: 'flex', flexDirection: 'column', gap: '10px', flexShrink: 0 }}>
        {PILLARS.map(({ Icon, label }) => {
          return (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: '9px',
              padding: '8px 14px', borderRadius: '8px',
              background: 'rgba(255,255,255,0.038)',
              border: '1px solid rgba(255,255,255,0.07)',
              whiteSpace: 'nowrap',
            }}>
              <Icon size={13} color="#C9A84C" strokeWidth={1.8} />
              <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'rgba(255,255,255,0.65)', letterSpacing: '0.01em' }}>
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

/* ── CategoryPanel ─────────────────────────────────────────────────────── */

function CategoryPanel({ label, accent, Icon: CatIcon, summary, tools }) {
  const accentRgb = rgb(accent);

  return (
    <motion.div
      variants={panelAnim}
      style={{
        borderRadius: '16px',
        background: 'rgba(255,255,255,0.026)',
        border: '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        overflow: 'hidden',
        position: 'relative',
        transition: 'border-color 0.28s ease, box-shadow 0.28s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `rgba(${accentRgb},0.28)`;
        e.currentTarget.style.boxShadow = `0 12px 40px rgba(${accentRgb},0.1)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Category header */}
      <div style={{
        padding: '18px 20px',
        background: `linear-gradient(135deg, rgba(${accentRgb},0.08) 0%, rgba(${accentRgb},0.03) 100%)`,
        borderBottom: `1px solid rgba(${accentRgb},0.14)`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '7px' }}>
          {/* Icon box */}
          <div style={{
            width: '34px', height: '34px', borderRadius: '9px', flexShrink: 0,
            background: `rgba(${accentRgb},0.12)`,
            border: `1px solid rgba(${accentRgb},0.24)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <CatIcon size={16} color={accent} strokeWidth={1.7} />
          </div>

          <div>
            <div style={{
              fontSize: '0.84rem', fontWeight: 700, color: '#ffffff',
              letterSpacing: '0.01em', lineHeight: 1.2,
            }}>
              {label}
            </div>
            <div style={{
              fontSize: '0.58rem', fontWeight: 500, color: accent,
              letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '2px',
            }}>
              {tools.length} tools
            </div>
          </div>
        </div>
        <div style={{
          fontSize: '0.7rem', color: 'rgba(255,255,255,0.34)', lineHeight: 1.55, fontWeight: 300,
        }}>
          {summary}
        </div>
      </div>

      {/* Tool grid — gap-as-border technique: 1px gaps show the container background as dividers */}
      <motion.div
        variants={tileStagger}
        className="toolkit-tool-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1px',
          background: `rgba(${accentRgb},0.06)`,
        }}
      >
        {tools.map((tool) => (
          <ToolTile key={tool.name} {...tool} accentRgb={accentRgb} accent={accent} />
        ))}
      </motion.div>
    </motion.div>
  );
}

/* ── ToolTile ──────────────────────────────────────────────────────────── */

function ToolTile({ Icon, name, desc, accent, accentRgb }) {
  return (
    <motion.div
      variants={tileAnim}
      style={{
        padding: '11px 13px',
        background: '#060915',
        cursor: 'default',
        transition: 'background 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = `rgba(${accentRgb},0.08)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = '#060915';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '9px' }}>
        {/* Icon box */}
        <div style={{
          width: '26px', height: '26px', borderRadius: '6px', flexShrink: 0,
          background: `rgba(${accentRgb},0.1)`,
          border: `1px solid rgba(${accentRgb},0.18)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginTop: '1px',
        }}>
          <Icon size={12} color={accent} strokeWidth={1.9} />
        </div>

        {/* Text */}
        <div style={{ minWidth: 0 }}>
          <div style={{
            fontSize: '0.73rem', fontWeight: 600, color: 'rgba(255,255,255,0.88)',
            letterSpacing: '0.005em', lineHeight: 1.3, marginBottom: '3px',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            {name}
          </div>
          <div style={{
            fontSize: '0.62rem', color: 'rgba(255,255,255,0.34)',
            lineHeight: 1.45, fontWeight: 300,
          }}>
            {desc}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
