import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Bell,
  Bot,
  Building2,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock3,
  Cpu,
  Fingerprint,
  LineChart,
  Menu,
  Banknote,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  X,
} from 'lucide-react'
import { Area, AreaChart, Bar, BarChart, ResponsiveContainer, XAxis } from 'recharts'
import { useState } from 'react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

const companies = ['NOVA', 'LYRA', 'AXON', 'CLOUD9', 'KINETIC', 'ATLAS']

const features = [
  { title: 'Attendance Management', icon: Clock3, text: 'Live punch, geo rules, late marks, overtime, and regularization.' },
  { title: 'Payroll System', icon: Banknote, text: 'Salary structures, deductions, reimbursements, and payslip-ready workflows.' },
  { title: 'AI HR Assistant', icon: Bot, text: 'Instant policy answers, smart actions, and guided employee support.' },
  { title: 'Recruitment', icon: Users, text: 'Hiring pipeline, interviews, offer workflows, and onboarding handoff.' },
  { title: 'Employee Tracking', icon: Fingerprint, text: 'Complete workforce visibility with profiles, assets, and movement history.' },
  { title: 'Leave Management', icon: CalendarCheck, text: 'Policy-based leave balances, approvals, comp off, and holidays.' },
  { title: 'Analytics Dashboard', icon: LineChart, text: 'Executive reports across attendance, payroll, teams, and performance.' },
  { title: 'Team Management', icon: Workflow, text: 'Departments, managers, org hierarchy, and role-based access.' },
  { title: 'Notifications', icon: Bell, text: 'Real-time alerts for approvals, tasks, payroll, and compliance events.' },
  { title: 'Multi-company Support', icon: Building2, text: 'Built for groups, branches, multiple policies, and distributed teams.' },
]

const aiFeatures = [
  'AI productivity analytics',
  'AI attendance prediction',
  'AI chatbot HR assistant',
  'AI smart insights',
  'AI resume screening',
]

const workflow = ['Add Employees', 'Track Attendance', 'Manage Payroll', 'Generate Reports', 'Improve Productivity']

const pricing = [
  { name: 'Starter', price: '₹99', text: 'For small teams starting HR automation.', features: ['Employee records', 'Attendance', 'Leave', 'Basic reports'] },
  { name: 'Professional', price: '₹249', text: 'For growing teams that need workflows.', featured: true, features: ['Payroll workflows', 'Recruitment', 'Assets', 'AI insights'] },
  { name: 'Enterprise', price: 'Custom', text: 'For multi-location and advanced control.', features: ['Multi-company', 'Advanced roles', 'Custom reports', 'Priority support'] },
]

const faqs = [
  ['Can this work with biometric attendance?', 'Yes. The product architecture supports attendance integrations through API connectors.'],
  ['Is payroll included?', 'The UI and backend foundation include payroll workflows; payslip generation and tax rules can be expanded by country policy.'],
  ['Does it support admin, manager, and employee roles?', 'Yes. The app already supports role-based access and can be expanded to Super Admin, HR Admin, Manager, and Employee.'],
  ['Can AI features be connected later?', 'Yes. The AI assistant and insights panels are designed as integration-ready surfaces.'],
]

const chartData = [
  { name: 'Mon', value: 42, payroll: 30 },
  { name: 'Tue', value: 58, payroll: 44 },
  { name: 'Wed', value: 52, payroll: 40 },
  { name: 'Thu', value: 69, payroll: 54 },
  { name: 'Fri', value: 74, payroll: 62 },
]

function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f9fc] text-slate-950">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-sm font-bold text-white">K</span>
            <span className="text-lg font-bold">Kavya HRMS</span>
          </Link>
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">
            <a href="#features" className="hover:text-slate-950">Features</a>
            <a href="#ai" className="hover:text-slate-950">AI</a>
            <a href="#workflow" className="hover:text-slate-950">Workflow</a>
            <a href="#pricing" className="hover:text-slate-950">Pricing</a>
          </div>
          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/login" className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">Login</Link>
            <Link to="/register" className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/15">Get Started</Link>
          </div>
          <button onClick={() => setMobileMenuOpen((current) => !current)} className="rounded-lg border border-slate-200 p-2 lg:hidden">
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="grid gap-3 text-sm font-medium text-slate-700">
              <a href="#features">Features</a>
              <a href="#ai">AI</a>
              <a href="#pricing">Pricing</a>
              <Link to="/login">Login</Link>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="relative pt-32">
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(59,130,246,0.16),rgba(168,85,247,0.10),rgba(14,165,233,0.12))]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:44px_44px]" />
          <div className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
              <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6 }}>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  AI-powered HR command center
                </div>
                <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-normal text-slate-950 sm:text-6xl lg:text-7xl">
                  Workforce intelligence for modern enterprise teams.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                  Run attendance, payroll, hiring, leave, assets, helpdesk, reports, and AI insights from one secure HRMS platform built for scale.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link to="/register" className="inline-flex items-center justify-center rounded-lg bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-900/20">
                    Get Started
                  </Link>
                  <Link to="/login" className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm">
                    <Play className="h-4 w-4" />
                    Book Demo
                  </Link>
                </div>
              </motion.div>

              <DashboardMockup />
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Trusted by modern teams worldwide</p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {companies.map((company) => (
                <div key={company} className="rounded-lg border border-slate-100 bg-slate-50 px-4 py-4 text-center text-sm font-bold text-slate-500">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="bg-white py-24">
          <SectionHeading eyebrow="Platform" title="Everything HR needs, designed as one calm operating system." text="Premium modules with clear workflows, role-based visibility, and enterprise-grade data surfaces." />
          <div className="mx-auto mt-12 grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-5 lg:px-8">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                  whileHover={{ y: -4 }}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-xl hover:shadow-slate-900/10"
                >
                  <Icon className="h-6 w-6 text-blue-600" />
                  <h3 className="mt-5 font-semibold text-slate-950">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{feature.text}</p>
                </motion.div>
              )
            })}
          </div>
        </section>

        <section className="bg-slate-950 py-24 text-white">
          <SectionHeading dark eyebrow="Dashboard" title="Executive visibility without spreadsheet chaos." text="A realistic HR command dashboard for attendance, payroll, employees, approvals, and AI insights." />
          <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
            <DashboardPreview />
          </div>
        </section>

        <section id="ai" className="bg-white py-24">
          <SectionHeading eyebrow="AI Layer" title="Smart HR assistance where work actually happens." text="Predict, summarize, screen, and guide teams with helpful AI experiences built into daily workflows." />
          <div className="mx-auto mt-12 grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
            {aiFeatures.map((item, index) => (
              <motion.div key={item} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <Cpu className="h-6 w-6 text-purple-600" />
                <p className="mt-4 font-semibold text-slate-950">{item}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="workflow" className="bg-slate-50 py-24">
          <SectionHeading eyebrow="Workflow" title="From joining to performance, every step stays connected." text="A clean timeline for the core employee lifecycle." />
          <div className="mx-auto mt-14 max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 md:grid-cols-5">
              {workflow.map((step, index) => (
                <div key={step} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950 text-sm font-bold text-white">{index + 1}</span>
                  <p className="mt-5 font-semibold text-slate-950">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <MobilePreview />
        <Testimonials />
        <Pricing />
        <Faq openFaq={openFaq} setOpenFaq={setOpenFaq} />

        <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl rounded-2xl bg-slate-950 px-6 py-14 text-center text-white shadow-2xl shadow-slate-900/20">
            <ShieldCheck className="mx-auto h-10 w-10 text-cyan-300" />
            <h2 className="mt-6 text-3xl font-bold sm:text-5xl">Manage your workforce smarter with AI-powered HRMS</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-300">Bring people operations, payroll, analytics, and employee experience into one enterprise-grade platform.</p>
            <Link to="/register" className="mt-8 inline-flex rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-950">Start now</Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

function SectionHeading({ eyebrow, title, text, dark = false }) {
  return (
    <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
      <p className={`text-sm font-bold uppercase tracking-[0.22em] ${dark ? 'text-cyan-300' : 'text-blue-600'}`}>{eyebrow}</p>
      <h2 className={`mt-4 text-3xl font-bold sm:text-5xl ${dark ? 'text-white' : 'text-slate-950'}`}>{title}</h2>
      <p className={`mt-5 text-base leading-7 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{text}</p>
    </div>
  )
}

function DashboardMockup() {
  return (
    <motion.div initial={{ opacity: 0, y: 28, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
      <div className="rounded-2xl border border-white/80 bg-white/80 p-3 shadow-2xl shadow-slate-900/20 backdrop-blur-xl">
        <div className="rounded-xl border border-slate-200 bg-slate-950 p-5 text-white">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <p className="text-xs text-slate-400">Live workforce pulse</p>
              <h3 className="text-lg font-bold">Admin Command</h3>
            </div>
            <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">98% uptime</span>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {['1,248 Employees', '934 Present', '₹42L Payroll'].map((item) => (
              <div key={item} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
                <p className="text-sm font-semibold">{item}</p>
                <div className="mt-3 h-2 rounded-full bg-slate-800">
                  <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-300" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 h-52 rounded-lg border border-slate-800 bg-slate-900 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <Area type="monotone" dataKey="value" stroke="#38bdf8" fill="#2563eb" fillOpacity={0.25} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -bottom-6 left-5 rounded-xl border border-white/80 bg-white p-4 shadow-xl">
        <p className="text-xs font-semibold text-slate-500">AI Insight</p>
        <p className="mt-1 text-sm font-bold text-slate-950">Attrition risk down 14%</p>
      </motion.div>
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute -right-3 top-14 rounded-xl border border-white/80 bg-white p-4 shadow-xl">
        <p className="text-xs font-semibold text-slate-500">Payroll</p>
        <p className="mt-1 text-sm font-bold text-slate-950">Ready for approval</p>
      </motion.div>
    </motion.div>
  )
}

function DashboardPreview() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-2xl">
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-4">
            {['Headcount 1,248', 'Present 934', 'Leave 42', 'Payroll ₹42L'].map((item) => (
              <div key={item} className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                <p className="text-sm font-semibold text-white">{item}</p>
                <p className="mt-2 text-xs text-slate-500">+12% this month</p>
              </div>
            ))}
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">
              <p className="mb-5 font-semibold text-white">Attendance trends</p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <XAxis dataKey="name" stroke="#64748b" />
                    <Area dataKey="value" stroke="#60a5fa" fill="#3b82f6" fillOpacity={0.22} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">
              <p className="mb-5 font-semibold text-white">Payroll graph</p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <Bar dataKey="payroll" fill="#a78bfa" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
            {['Aarav Sharma - Engineering - Present', 'Priya Nair - Product - On Leave', 'Dev Mehta - Marketing - Remote'].map((row) => (
              <div key={row} className="border-b border-slate-800 px-5 py-4 text-sm text-slate-300 last:border-0">{row}</div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-5">
          <Bot className="h-8 w-8 text-cyan-300" />
          <h3 className="mt-5 text-xl font-bold text-white">AI insights panel</h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">Attendance anomalies detected in Sales. Three payroll approvals are delayed. Two high-fit candidates match current engineering openings.</p>
          <div className="mt-5 space-y-3">
            {['Review anomaly', 'Approve payroll', 'Screen resumes'].map((item) => (
              <button key={item} className="w-full rounded-lg bg-white/10 px-4 py-3 text-left text-sm font-semibold text-white hover:bg-white/15">{item}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function MobilePreview() {
  const screens = [
    ['Punch In', '09:42 AM', 'Office geofence verified'],
    ['Apply Leave', '2 days', 'Manager approval pending'],
    ['Notifications', '8 new', 'Payroll and attendance alerts'],
  ]

  return (
    <section className="bg-white py-24">
      <SectionHeading eyebrow="Mobile" title="A focused mobile experience for employees and managers." text="Punch, approve, request, and respond from anywhere with clean mobile-first screens." />
      <div className="mx-auto mt-12 grid max-w-5xl gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
        {screens.map((screen) => (
          <div key={screen[0]} className="mx-auto w-full max-w-[260px] rounded-[28px] border-8 border-slate-950 bg-slate-950 p-3 shadow-2xl">
            <div className="rounded-[20px] bg-white p-5">
              <p className="text-sm font-semibold text-slate-500">{screen[0]}</p>
              <p className="mt-8 text-3xl font-bold text-slate-950">{screen[1]}</p>
              <p className="mt-2 text-sm text-slate-600">{screen[2]}</p>
              <div className="mt-10 rounded-xl bg-slate-950 px-4 py-3 text-center text-sm font-semibold text-white">Continue</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="bg-slate-50 py-24">
      <SectionHeading eyebrow="Customers" title="Built for teams that expect reliability and polish." text="A trustworthy interface for HR leaders, finance teams, managers, and employees." />
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        {['The cleanest HR dashboard our team has used.', 'Payroll and attendance finally live together.', 'AI insights make reviews and approvals faster.'].map((quote, index) => (
          <div key={quote} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-lg font-semibold leading-8 text-slate-950">{quote}</p>
            <p className="mt-5 text-sm text-slate-500">HR Leader {index + 1}, Enterprise Team</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="bg-white py-24">
      <SectionHeading eyebrow="Pricing" title="Plans for every stage of growth." text="Start simple, then scale into payroll, AI, and multi-company operations." />
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        {pricing.map((plan) => (
          <div key={plan.name} className={`rounded-2xl border p-6 ${plan.featured ? 'border-slate-950 bg-slate-950 text-white shadow-2xl shadow-slate-900/20' : 'border-slate-200 bg-white text-slate-950 shadow-sm'}`}>
            <h3 className="text-xl font-bold">{plan.name}</h3>
            <p className={`mt-2 text-sm ${plan.featured ? 'text-slate-300' : 'text-slate-600'}`}>{plan.text}</p>
            <p className="mt-8 text-4xl font-extrabold">{plan.price}</p>
            <div className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <p key={feature} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-cyan-400" />
                  {feature}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Faq({ openFaq, setOpenFaq }) {
  return (
    <section className="bg-slate-50 py-24">
      <SectionHeading eyebrow="FAQ" title="Answers before your demo." text="A quick look at architecture, rollout, and future expansion." />
      <div className="mx-auto mt-12 max-w-3xl px-4 sm:px-6 lg:px-8">
        {faqs.map(([question, answer], index) => (
          <button key={question} onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="mb-3 w-full rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="font-semibold text-slate-950">{question}</span>
              <ChevronDown className={`h-5 w-5 text-slate-500 ${openFaq === index ? 'rotate-180' : ''}`} />
            </div>
            {openFaq === index && <p className="mt-4 text-sm leading-6 text-slate-600">{answer}</p>}
          </button>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <div>
          <p className="text-lg font-bold text-slate-950">Kavya HRMS</p>
          <p className="mt-3 text-sm leading-6 text-slate-600">Modern workforce management for ambitious teams.</p>
        </div>
        {['Product', 'Features', 'Contact'].map((group) => (
          <div key={group}>
            <p className="font-semibold text-slate-950">{group}</p>
            <div className="mt-4 grid gap-3 text-sm text-slate-600">
              <a href="#features">Platform</a>
              <a href="#pricing">Pricing</a>
              <a href="#ai">AI</a>
              <a href="#workflow">Workflow</a>
            </div>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Kavya HRMS. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  )
}

export default LandingPage
