import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  BookOpen,
  BrainCircuit,
  Check,
  CheckCircle2,
  Compass,
  Flame,
  GraduationCap,
  Lightbulb,
  MessageCircle,
  Moon,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Target,
  TrendingUp,
  Upload,
} from 'lucide-react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import '../App.css';

const examCategories = [
  { name: 'JEE', detail: 'Engineering entrance', color: 'lavender' },
  { name: 'NEET', detail: 'Medical entrance', color: 'mint' },
  { name: 'CBSE', detail: 'Classes 6–12', color: 'blue' },
  { name: 'ICSE', detail: 'School boards', color: 'peach' },
  { name: 'SSC', detail: 'Government exams', color: 'pink' },
  { name: 'UPSC', detail: 'Civil services', color: 'sand' },
  { name: 'GATE', detail: 'Graduate aptitude', color: 'blue' },
  { name: 'CUET', detail: 'University entrance', color: 'mint' },
  { name: 'CAT', detail: 'Management entrance', color: 'lavender' },
];

const features = [
  {
    icon: Target,
    title: 'AI study planner',
    description: 'A practical daily plan shaped around your syllabus, schedule, and goals.',
    color: 'lavender',
  },
  {
    icon: BrainCircuit,
    title: 'Weakness detection',
    description: 'Spot the concepts holding you back and focus your effort where it matters.',
    color: 'blue',
  },
  {
    icon: TrendingUp,
    title: 'Rank predictor',
    description: 'Explore a progress-based estimate of your exam readiness as you practice.',
    color: 'mint',
  },
  {
    icon: RefreshCw,
    title: 'Smart revision engine',
    description: 'Bring important concepts back at the right time, before they fade.',
    color: 'peach',
  },
  {
    icon: BookOpen,
    title: 'Mock test generator',
    description: 'Practice with focused question sets built around the topics you need next.',
    color: 'pink',
  },
  {
    icon: MessageCircle,
    title: 'AI mentor chat',
    description: 'Ask a question, get an explanation, and keep moving without losing your flow.',
    color: 'sand',
  },
];

const steps = [
  {
    number: '01',
    icon: Upload,
    title: 'Bring your syllabus',
    description: 'Upload a syllabus or choose an exam pathway to set your destination.',
  },
  {
    number: '02',
    icon: CheckCircle2,
    title: 'Find your starting point',
    description: 'A short diagnostic helps map what already clicks and what needs attention.',
  },
  {
    number: '03',
    icon: Compass,
    title: 'Get your AI roadmap',
    description: 'See the next topics, recommended practice, and a manageable plan for today.',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Track your progress',
    description: 'See your readiness take shape and revisit your rank estimate as you improve.',
  },
];

const subjectProgress = {
  Physics: { score: 72, color: 'violet', next: 'Electrostatics' },
  Chemistry: { score: 84, color: 'mint', next: 'Chemical kinetics' },
  Mathematics: { score: 61, color: 'blue', next: 'Integration' },
};

const faqs = [
  {
    question: 'What does StudySync AI do?',
    answer:
      'StudySync turns your syllabus and practice into a clear study roadmap. It helps you understand what to study next, where to focus, and how your exam readiness is progressing.',
  },
  {
    question: 'Which exams can I prepare for?',
    answer:
      'The landing page highlights JEE, NEET, CBSE, ICSE, SSC, UPSC, GATE, CUET, and CAT. Choose a pathway when you create your profile to see the options currently available in the app.',
  },
  {
    question: 'Is the rank prediction a guarantee?',
    answer:
      'No. A prediction is an estimate based on available practice and progress signals, not a promise of an exam result. Treat it as one planning input alongside your mock tests and preparation.',
  },
  {
    question: 'Can I try it for free?',
    answer:
      'Yes. Start with a free account and explore your study profile. Any paid plan shown on this page is an illustrative preview and should be confirmed before purchase.',
  },
];

const planOptions = [
  {
    name: 'Free',
    price: '₹0',
    cadence: 'to get started',
    description: 'A clear first step for your next study session.',
    features: ['One study profile', 'Starter study roadmap', 'Progress overview'],
    action: 'Start for free',
  },
  {
    name: 'Pro',
    price: '₹499',
    cadence: 'per month · sample',
    description: 'More ways to make every study session count.',
    features: ['Everything in Free', 'Topic-level insights', 'Smart revision suggestions', 'Practice recommendations'],
    action: 'Explore Pro',
    featured: true,
  },
  {
    name: 'Premium',
    price: '₹999',
    cadence: 'per month · sample',
    description: 'A more guided experience for ambitious goals.',
    features: ['Everything in Pro', 'Expanded AI mentor access', 'Detailed readiness insights', 'Priority support'],
    action: 'Explore Premium',
  },
];

const currentYear = new Date().getFullYear();

function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function DashboardPreview() {
  const [activeSubject, setActiveSubject] = useState('Physics');
  const subject = subjectProgress[activeSubject];

  return (
    <div className="preview-stage" id="preview" aria-label="Interactive StudySync dashboard preview">
      <motion.div
        className="preview-orbit preview-orbit-one"
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="preview-orbit preview-orbit-two"
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />

      <motion.aside
        className="floating-note floating-note-top"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.45 }}
      >
        <span className="note-icon note-icon-green"><Check size={15} /></span>
        <span><strong>One step at a time</strong><small>Your roadmap is ready</small></span>
      </motion.aside>

      <motion.aside
        className="floating-note floating-note-bottom"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.45 }}
      >
        <span className="note-icon note-icon-peach"><Flame size={15} /></span>
        <span><strong>7-day streak</strong><small>Keep the momentum</small></span>
      </motion.aside>

      <motion.div
        className="dashboard-window"
        initial={{ opacity: 0, y: 24, rotate: 1.2 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="dashboard-topbar">
          <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
          <span>YOUR STUDY SPACE</span>
          <span className="live-pill"><i /> LIVE PREVIEW</span>
        </div>
        <div className="dashboard-content">
          <div className="dashboard-welcome">
            <div>
              <span className="dashboard-kicker">MONDAY, MAY 12</span>
              <h3>Your next step, <span>figured out.</span></h3>
              <p>A little progress today goes a long way.</p>
            </div>
            <div className="avatar-stack" aria-label="Sample learner profile"><span>S</span></div>
          </div>

          <div className="dashboard-summary-grid">
            <article className="summary-card summary-card-purple">
              <span className="summary-icon"><Target size={15} /></span>
              <span className="summary-label">Readiness</span>
              <strong>On your way</strong>
              <small>Based on your practice</small>
            </article>
            <article className="summary-card summary-card-blue">
              <span className="summary-icon"><Award size={15} /></span>
              <span className="summary-label">Rank estimate</span>
              <strong>In progress</strong>
              <small>Sample estimate</small>
            </article>
            <article className="summary-card summary-card-green">
              <span className="summary-icon"><Flame size={15} /></span>
              <span className="summary-label">Study streak</span>
              <strong>7 days</strong>
              <small>One day at a time</small>
            </article>
          </div>

          <div className="dashboard-lower-grid">
            <article className="chart-card">
              <div className="preview-card-heading">
                <div><h4>Progress over time</h4><p>A sample view of your practice</p></div>
                <span className="chart-trend"><TrendingUp size={13} /> Trending up</span>
              </div>
              <div className="chart-tabs" role="group" aria-label="Choose a subject to preview">
                {Object.keys(subjectProgress).map((name) => (
                  <button
                    className={activeSubject === name ? 'chart-tab chart-tab-active' : 'chart-tab'}
                    key={name}
                    onClick={() => setActiveSubject(name)}
                    aria-pressed={activeSubject === name}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <svg className="progress-chart" viewBox="0 0 360 128" role="img" aria-label={`${activeSubject} sample progress chart`}>
                <defs>
                  <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#9370f5" stopOpacity=".22" />
                    <stop offset="100%" stopColor="#9370f5" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M24 99H348M24 68H348M24 37H348" className="chart-gridline" />
                <path d="M24 102 C52 92 59 82 82 86 S119 70 139 77 S176 52 201 62 S238 43 257 51 S296 25 322 34 S339 22 348 18 L348 117 L24 117 Z" fill="url(#chartFill)" />
                <path d="M24 102 C52 92 59 82 82 86 S119 70 139 77 S176 52 201 62 S238 43 257 51 S296 25 322 34 S339 22 348 18" className="chart-line" />
                <circle cx="348" cy="18" r="4.5" className="chart-dot" />
                <text x="23" y="126">WEEK 1</text><text x="126" y="126">WEEK 2</text><text x="235" y="126">WEEK 3</text>
              </svg>
            </article>

            <article className="focus-card">
              <div className="preview-card-heading">
                <div><h4>Next best focus</h4><p>One topic to move forward</p></div>
                <span className="focus-sparkle"><Sparkles size={14} /></span>
              </div>
              <div className="focus-topic">
                <span className={`topic-mark topic-mark-${subject.color}`}><Lightbulb size={17} /></span>
                <div><strong>{subject.next}</strong><small>{activeSubject} · Recommended next</small></div>
              </div>
              <div className="focus-progress-label"><span>Topic confidence</span><strong>{subject.score}%</strong></div>
              <div className="focus-progress"><span className={`focus-progress-fill focus-fill-${subject.color}`} style={{ width: `${subject.score}%` }} /></div>
              <Link to="/assessment" className="focus-cta">View your roadmap <ArrowRight size={14} /></Link>
            </article>
          </div>
          <div className="dashboard-footer-note"><Sparkles size={13} /> A personalized plan, one good decision at a time.</div>
        </div>
      </motion.div>
    </div>
  );
}

function HomePage() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('studysync-theme') === 'dark');
  const reduceMotion = useReducedMotion();
  const [annualBilling, setAnnualBilling] = useState(false);

  const toggleTheme = () => {
    setDarkMode((current) => {
      const next = !current;
      localStorage.setItem('studysync-theme', next ? 'dark' : 'light');
      return next;
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={`landing-page${darkMode ? ' landing-page-dark' : ''}`}>
        <header className="landing-header">
          <a className="brand-lockup" href="#top" aria-label="StudySync AI home">
            <span className="brand-mark"><Compass size={21} strokeWidth={2.2} /></span>
            <span className="brand-wordmark">studysync<span>ai</span></span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#how-it-works">How it works</a>
            <a href="#features">Features</a>
            <a href="#exams">Exams</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="header-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
              title={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
            >
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Link to="/login" className="header-signin">Sign in</Link>
            <Link to="/register" className="button button-primary header-cta">Get started <ArrowRight size={15} /></Link>
          </div>
        </header>

        <main id="top">
          <section className="hero-section">
            <div className="hero-glow hero-glow-one" aria-hidden="true" />
            <div className="hero-glow hero-glow-two" aria-hidden="true" />
            <div className="hero-layout">
              <motion.div
                className="hero-copy"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
              >
                <span className="hero-badge"><span className="badge-spark"><Sparkles size={13} /></span> YOUR PERSONAL AI STUDY COMPANION</span>
                <h1>Your Academic GPS <span>Powered by AI</span></h1>
                <p className="hero-description">
                  Get personalized study roadmaps, identify weak topics, predict exam ranks, and know exactly what to study next.
                </p>
                <div className="hero-actions">
                  <Link to="/register" className="button button-primary button-large">Start Free Assessment <ArrowRight size={17} /></Link>
                  <a href="#preview" className="button button-secondary button-large"><span className="play-icon"><Play size={12} fill="currentColor" /></span> Watch demo</a>
                </div>
                <div className="hero-reassurance"><ShieldCheck size={15} /> Free to start <span /> No credit card needed <span /> Your pace, your plan</div>
                <div className="hero-social-proof">
                  <div className="avatar-row" aria-hidden="true"><span>R</span><span>A</span><span>M</span><span>S</span></div>
                  <div><div className="star-row" aria-label="Sample five-star rating"><Star /><Star /><Star /><Star /><Star /><small>5.0</small></div><p>Made for learners with big goals</p></div>
                </div>
              </motion.div>
              <DashboardPreview />
            </div>
            <a href="#trust" className="scroll-cue">A clearer way to prepare <ArrowDownRight size={15} /></a>
          </section>

          <section className="trust-section section-shell" id="trust">
            <div className="trust-intro">
              <span className="eyebrow">FOCUS ON WHAT MOVES YOU FORWARD</span>
              <p>No inflated numbers. Just a smarter way to see your study journey.</p>
            </div>
            <div className="trust-metrics">
              <div className="trust-metric"><strong>Every learner</strong><span>Students enrolled</span><small>Your journey starts here</small></div>
              <div className="trust-metric"><strong>Every answer</strong><span>Questions analyzed</span><small>Progress, one practice at a time</small></div>
              <div className="trust-metric"><strong>9 pathways</strong><span>Exams supported</span><small>Across school and entrance prep</small></div>
              <div className="trust-metric"><strong>Progress-led</strong><span>Prediction accuracy</span><small>Estimates, never guarantees</small></div>
            </div>
          </section>

          <section className="how-section section-shell" id="how-it-works">
            <SectionHeading
              eyebrow="A PLAN THAT MOVES WITH YOU"
              title="From “where do I start?” to “I’ve got this.”"
              description="A simple loop that turns a big syllabus into your next small win."
            />
            <div className="steps-grid">
              {steps.map(({ number, icon: Icon, title, description }, index) => (
                <motion.article
                  className="step-card"
                  key={number}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <div className="step-topline"><span>{number}</span><Icon size={20} /></div>
                  {index < steps.length - 1 && <div className="step-connector" aria-hidden="true" />}
                  <h3>{title}</h3>
                  <p>{description}</p>
                </motion.article>
              ))}
            </div>
          </section>

          <section className="features-section section-shell" id="features">
            <div className="features-heading-row">
              <SectionHeading
                centered={false}
                eyebrow="YOUR AI STUDY TOOLKIT"
                title="A little less guesswork. A lot more growth."
                description="Thoughtful tools that work together to make your preparation feel more personal."
              />
              <Link to="/register" className="text-link">Explore your study space <ArrowRight size={15} /></Link>
            </div>
            <div className="feature-grid">
              {features.map(({ icon: Icon, title, description, color }, index) => (
                <motion.article
                  className="feature-card"
                  key={title}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                >
                  <div className={`feature-icon feature-icon-${color}`}><Icon size={20} /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ArrowRight className="feature-arrow" size={16} aria-hidden="true" />
                </motion.article>
              ))}
            </div>
          </section>

          <section className="dashboard-section section-shell">
            <div className="dashboard-promo">
              <div className="dashboard-promo-copy">
                <span className="eyebrow">A DASHBOARD THAT MAKES SENSE</span>
                <h2>See your progress.<br /><span>Find your next move.</span></h2>
                <p>Keep your goals, recent practice, and next best focus in one calm, clear space.</p>
                <ul className="dashboard-benefits">
                  <li><Check size={15} /> Progress that’s easy to understand</li>
                  <li><Check size={15} /> Gentle nudges for topics to revisit</li>
                  <li><Check size={15} /> Study streaks to celebrate consistency</li>
                  <li><Check size={15} /> Readiness estimates that evolve with you</li>
                </ul>
                <Link to="/register" className="button button-light">See your own roadmap <ArrowRight size={16} /></Link>
              </div>
              <div className="dashboard-promo-art">
                <div className="promo-orb promo-orb-one" aria-hidden="true" />
                <div className="promo-orb promo-orb-two" aria-hidden="true" />
                <div className="promo-mini-card promo-alert-card">
                  <span className="mini-alert-icon"><Lightbulb size={15} /></span>
                  <div><strong>Time to revisit</strong><small>2 topics ready for review</small></div>
                  <ArrowRight size={14} />
                </div>
                <div className="promo-mini-card promo-rank-card">
                  <div className="rank-card-icon"><Award size={17} /></div>
                  <div><small>YOUR READINESS</small><strong>Taking shape</strong><span>Every practice session counts</span></div>
                  <TrendingUp className="rank-trend-icon" size={22} />
                </div>
                <div className="promo-week-card">
                  <div className="week-heading"><strong>This week</strong><span>Sample activity</span></div>
                  <div className="week-bars" aria-label="Sample study activity chart">
                    {[38, 63, 48, 82, 57, 91, 70].map((height, index) => (
                      <div className={`week-bar${index === 5 ? ' week-bar-active' : ''}`} key={index}><span style={{ height: `${height}%` }} /><small>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</small></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="exams-section section-shell" id="exams">
            <SectionHeading
              eyebrow="WHEREVER YOU’RE HEADED"
              title="One study companion. Your kind of exam."
              description="Explore a pathway for the syllabus and goals that matter to you."
            />
            <div className="exam-grid">
              {examCategories.map((exam) => (
                <Link className="exam-card" to="/register" key={exam.name}>
                  <span className={`exam-icon exam-icon-${exam.color}`}><GraduationCap size={19} /></span>
                  <span><strong>{exam.name}</strong><small>{exam.detail}</small></span>
                  <ArrowRight size={15} className="exam-arrow" />
                </Link>
              ))}
            </div>
            <div className="preset-launcher">
              <div>
                <span className="eyebrow">YOUR PATH, YOUR WAY</span>
                <p>Not seeing your university or exam?</p>
                <small className="custom-pathway-note">Enter any institution, degree, or assessment when you create your account.</small>
              </div>
              <Link to="/register" className="text-link">Create a custom study path <ArrowRight size={15} /></Link>
            </div>
          </section>

          <section className="comparison-section section-shell">
            <SectionHeading
              eyebrow="A DIFFERENT KIND OF PREP"
              title="Keep the guidance. Make it personal."
              description="StudySync adds a responsive, data-informed layer to the effort you already put in."
            />
            <div className="comparison-card">
              <div className="comparison-row comparison-header"><span>YOUR PREPARATION</span><span>TRADITIONAL APPROACH</span><span className="comparison-brand"><Compass size={14} /> STUDYSYNC AI</span></div>
              {[
                ['A fixed timetable for everyone', 'A study roadmap shaped around you'],
                ['Find gaps after a test', 'Spot topics to revisit as you practice'],
                ['Study alone between classes', 'Get on-demand AI study guidance'],
                ['Progress feels hard to measure', 'See momentum and readiness together'],
                ['One-size-fits-all revision', 'Practice aligned to your next step'],
              ].map(([traditional, studysync]) => (
                <div className="comparison-row" key={traditional}>
                  <span><span className="comparison-cross">—</span>{traditional}</span>
                  <span className="comparison-old"><span className="comparison-cross">—</span>Traditional coaching</span>
                  <span className="comparison-new"><CheckCircle2 size={16} />{studysync}</span>
                </div>
              ))}
              <div className="comparison-footnote"><Lightbulb size={14} /> StudySync is a study companion—not a replacement for teachers or coaching.</div>
            </div>
          </section>

          <section className="testimonials-section section-shell">
            <SectionHeading
              eyebrow="A LITTLE ENCOURAGEMENT GOES A LONG WAY"
              title="Small wins deserve to be celebrated."
              description="Representative student moments—sample stories, not verified customer reviews."
            />
            <div className="testimonial-grid">
              {[
                { quote: 'I finally had one clear topic to focus on instead of a huge list I didn’t know how to start.', name: 'A curious learner', goal: 'Building a daily study habit', initials: 'CL' },
                { quote: 'Seeing what I understood—and what I needed to revisit—made revision feel much less overwhelming.', name: 'A focused learner', goal: 'Preparing for entrance exams', initials: 'FL' },
                { quote: 'The roadmap helped me turn my study goal into little steps I could actually fit into my week.', name: 'A steady learner', goal: 'Balancing study and school', initials: 'SL' },
              ].map((story) => (
                <article className="testimonial-card" key={story.initials}>
                  <div className="testimonial-stars" aria-label="Illustrative five-star rating"><Star /><Star /><Star /><Star /><Star /></div>
                  <blockquote>“{story.quote}”</blockquote>
                  <div className="testimonial-person"><span>{story.initials}</span><div><strong>{story.name}</strong><small>{story.goal}</small></div><CheckCircle2 size={15} className="testimonial-check" /></div>
                </article>
              ))}
            </div>
          </section>

          <section className="pricing-section section-shell" id="pricing">
            <SectionHeading
              eyebrow="A GOOD PLAN SHOULD FEEL WITHIN REACH"
              title="Start free. Find your rhythm."
              description="Choose the amount of guidance that works for you. Sample pricing below is for illustration."
            />
            <div className="billing-switch" role="group" aria-label="Billing period">
              <button onClick={() => setAnnualBilling(false)} className={!annualBilling ? 'billing-option billing-option-active' : 'billing-option'} aria-pressed={!annualBilling}>Monthly</button>
              <button onClick={() => setAnnualBilling(true)} className={annualBilling ? 'billing-option billing-option-active' : 'billing-option'} aria-pressed={annualBilling}>Yearly <span>Save 20%</span></button>
            </div>
            <div className="pricing-grid">
              {planOptions.map((plan) => {
                const displayedPrice = annualBilling && plan.name === 'Pro'
                  ? '₹399'
                  : annualBilling && plan.name === 'Premium'
                    ? '₹799'
                    : plan.price;
                return (
                <article className={`pricing-card${plan.featured ? ' pricing-card-featured' : ''}`} key={plan.name}>
                  {plan.featured && <span className="popular-tag"><Sparkles size={12} /> MOST POPULAR</span>}
                  <span className="plan-name">{plan.name}</span>
                  <p className="plan-description">{plan.description}</p>
                  <div className="plan-price"><strong>{displayedPrice}</strong><span>/{annualBilling && plan.name !== 'Free' ? 'month, billed yearly' : plan.cadence}</span></div>
                  {plan.name !== 'Free' && <p className="pricing-preview-note">Illustrative preview pricing</p>}
                  <Link to="/register" className={plan.featured ? 'button button-primary plan-button' : 'button button-secondary plan-button'}>{plan.action} <ArrowRight size={15} /></Link>
                  <div className="plan-includes">INCLUDES</div>
                  <ul>{plan.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
                </article>
                );
              })}
            </div>
            <p className="pricing-disclaimer">Plan names, features, and prices are illustrative and may differ from currently available offerings.</p>
          </section>

          <section className="faq-section section-shell" id="faq">
            <div className="faq-layout">
              <div className="faq-intro">
                <span className="eyebrow">GOOD QUESTIONS</span>
                <h2>Wondering how it works?</h2>
                <p>Here are a few things learners often ask before they begin.</p>
                <Link to="/register" className="text-link">Start exploring <ArrowRight size={15} /></Link>
              </div>
              <div className="faq-list">
                {faqs.map((faq) => (
                  <details className="faq-item" key={faq.question}>
                    <summary>{faq.question}<span className="faq-chevron"><ArrowDownRight size={17} /></span></summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="final-cta-section section-shell">
            <div className="final-cta">
              <div className="cta-decoration cta-decoration-one" aria-hidden="true" />
              <div className="cta-decoration cta-decoration-two" aria-hidden="true" />
              <div className="cta-content">
                <span className="eyebrow">YOUR NEXT STEP IS CLOSER THAN YOU THINK</span>
                <h2>Ready to find your way?</h2>
                <p>Start with a free assessment and turn a big goal into your next small win.</p>
                <Link to="/register" className="button button-light button-large">Start your free assessment <ArrowRight size={17} /></Link>
              </div>
              <div className="cta-compass" aria-hidden="true"><Compass size={82} strokeWidth={1.1} /></div>
            </div>
          </section>
        </main>

        <footer className="landing-footer">
          <div className="footer-main">
            <div className="footer-brand">
              <a className="brand-lockup" href="#top" aria-label="StudySync AI home">
                <span className="brand-mark"><Compass size={21} strokeWidth={2.2} /></span>
                <span className="brand-wordmark">studysync<span>ai</span></span>
              </a>
              <p>Your academic GPS. A little more clarity for every step of your learning journey.</p>
            </div>
            <div className="footer-links">
              <div><strong>Explore</strong><a href="#how-it-works">How it works</a><a href="#features">AI features</a><a href="#exams">Exam pathways</a></div>
              <div><strong>StudySync</strong><Link to="/login">Sign in</Link><Link to="/register">Create account</Link><a href="#pricing">Plans</a></div>
              <div><strong>Good to know</strong><a href="#faq">FAQs</a><a href="mailto:hello@studysync.ai">Get in touch</a></div>
            </div>
          </div>
          <div className="footer-bottom"><span>© {currentYear} StudySync AI. Made for learners with big goals.</span><span>Built to support your next study session.</span></div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default HomePage;
