import { motion } from 'framer-motion';
import { Download, MapPin } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.13, delayChildren: 0.5 },
  },
};

const fadeSlideUp = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.75, ease: 'easeOut' },
  },
};

const STATS = [
  { value: '200+', label: 'Workforce Supported' },
  { value: 'HRIS', label: 'ERP & Systems Exposure' },
  { value: 'UAE', label: 'HR Operations Experience' },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: '#060915' }}
    >
      {/* Background Glows */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 w-[750px] h-[750px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(109,40,217,0.22) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }}
        animate={{ scale: [1, 1.08, 1], x: [0, 20, 0], y: [0, -14, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 w-[650px] h-[650px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(201,168,76,0.17) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }}
        animate={{ scale: [1, 1.1, 1], x: [0, -16, 0], y: [0, 12, 0] }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      {/* Dot Grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 lg:px-20 pt-28 pb-32">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          {/* Badge */}
          <motion.div variants={fadeIn} className="mb-8">
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
              style={{
                fontSize: '0.68rem',
                fontWeight: 500,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                border: '1px solid rgba(201,168,76,0.28)',
                background: 'rgba(201,168,76,0.07)',
                color: '#C9A84C',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: '#4ade80',
                  boxShadow: '0 0 7px #4ade80',
                }}
              />
              Open to Opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={fadeSlideUp}
            className="tracking-tight mb-5"
            style={{
              fontSize: 'clamp(3rem, 7.5vw, 5.5rem)',
              fontWeight: 700,
              lineHeight: 1.07,
            }}
          >
            <span
              className="block"
              style={{
                color: 'rgba(255,255,255,0.38)',
                fontWeight: 300,
                fontSize: '0.52em',
                letterSpacing: '0.05em',
                marginBottom: '0.2em',
              }}
            >
              Hello, I&apos;m
            </span>

            <span
              style={{
                background:
                  'linear-gradient(135deg, #ffffff 10%, rgba(255,255,255,0.72) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Aman Fadi
            </span>
          </motion.h1>

          {/* Title */}
          <motion.div variants={fadeSlideUp} className="mb-3">
            <div
              className="flex flex-wrap items-center gap-x-3 gap-y-1"
              style={{
                fontWeight: 300,
                fontSize: '1.05rem',
                letterSpacing: '0.01em',
              }}
            >
              <span style={{ color: '#C9A84C', fontWeight: 500 }}>
                HR Executive
              </span>

              <span style={{ color: 'rgba(255,255,255,0.15)' }}>|</span>

              <span style={{ color: '#8B9DC7' }}>
                Recruitment & HR Operations
              </span>

              <span style={{ color: 'rgba(255,255,255,0.15)' }}>|</span>

              <span style={{ color: '#8B9DC7' }}>
                HRIS & ERP Support
              </span>
            </div>
          </motion.div>

          {/* Location */}
          <motion.div
            variants={fadeIn}
            className="flex items-center gap-1.5 mb-7"
            style={{
              color: 'rgba(255,255,255,0.28)',
              fontSize: '0.8rem',
            }}
          >
            <MapPin size={13} strokeWidth={1.5} />
            <span>United Arab Emirates</span>
          </motion.div>

          {/* Line */}
          <motion.div
            variants={fadeIn}
            className="mb-7"
            style={{
              width: '48px',
              height: '2px',
              borderRadius: '9999px',
              background: 'linear-gradient(90deg, #7C3AED, #C9A84C)',
            }}
          />

          {/* Bio */}
          <motion.p
            variants={fadeSlideUp}
            className="mb-10"
            style={{
              color: '#8B9DC7',
              fontSize: '1.05rem',
              lineHeight: 1.85,
              fontWeight: 300,
            }}
          >
            Detail-oriented HR professional with UAE experience supporting
            recruitment, HR operations, onboarding, compliance tracking,
            payroll coordination, and HRIS/ERP systems. Passionate about
            talent acquisition, HR technology, and building efficient
            people-focused processes within modern organizations.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeSlideUp}
            className="flex flex-wrap items-center gap-4 mb-14"
          >
            <motion.a
              href="/resume/Aman_Fadi_Resume.pdf"
              download="Aman_Fadi_Resume.pdf"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '0.875rem 1.85rem',
                borderRadius: '8px',
                background:
                  'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
                border: '1px solid rgba(124,58,237,0.45)',
                boxShadow: '0 0 24px rgba(124,58,237,0.25)',
                color: '#ffffff',
                fontSize: '0.875rem',
                fontWeight: 500,
                letterSpacing: '0.025em',
                textDecoration: 'none',
              }}
              className="inline-flex items-center gap-2.5"
            >
              <Download size={15} strokeWidth={2} />
              Download Resume
            </motion.a>

            <motion.a
              href="https://linkedin.com/in/aman-fadi-95b546294"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '0.875rem 1.85rem',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(12px)',
                color: 'rgba(255,255,255,0.68)',
                fontSize: '0.875rem',
                fontWeight: 500,
                letterSpacing: '0.025em',
                textDecoration: 'none',
              }}
              className="inline-flex items-center gap-2.5"
            >
              <FaLinkedinIn size={14} />
              LinkedIn Profile
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeIn}
            className="flex flex-wrap items-center gap-x-10 gap-y-5"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-0.5">
                <span
                  style={{
                    fontSize: '1.65rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </span>

                <span
                  style={{
                    fontSize: '0.67rem',
                    color: 'rgba(255,255,255,0.32)',
                    letterSpacing: '0.13em',
                    textTransform: 'uppercase',
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}