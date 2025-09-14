import React from 'react'
import { motion } from 'framer-motion'
import { Instagram, Mail, ArrowRight, Globe, Sparkles, Palette, Layout, Box, Megaphone, Monitor, PenTool, Image as ImageIcon } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

function Card({ className = '', children }) {
  return <div className={`rounded-2xl border border-zinc-200 bg-white ${className}`}>{children}</div>
}
function CardHeader({ children }) { return <div className="p-5 border-b border-zinc-200">{children}</div> }
function CardTitle({ children }) { return <h3 className="font-medium">{children}</h3> }
function CardContent({ className = '', children }) { return <div className={`p-5 ${className}`}>{children}</div> }
function Button({ className = '', children, ...props }) {
  return <button className={`inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-2xl bg-zinc-900 text-white hover:bg-zinc-800 transition ${className}`} {...props}>{children}</button>
}

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* Nav */}
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/80 border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-2xl bg-zinc-900 text-white grid place-items-center font-bold">A</div>
            <span className="font-semibold tracking-tight">ATRA Studios</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#work" className="hover:opacity-70">Work</a>
            <a href="#services" className="hover:opacity-70">Services</a>
            <a href="#about" className="hover:opacity-70">About</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contact"><Button>Start a project</Button></a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 via-white to-zinc-100" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
          <motion.div initial="hidden" animate="show" variants={stagger} className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div variants={fadeUp}>
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600">
                <Sparkles className="h-3.5 w-3.5" /> Premium brand and design studio
              </div>
              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight">
                Build a brand clients remember
              </h1>
              <p className="mt-4 text-zinc-600 text-base sm:text-lg max-w-xl">
                ATRA Studios helps founders and teams move from idea to identity with strategy, design, and content that looks good and works hard.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#contact"><Button className="px-6">Let’s talk <ArrowRight className="ml-2 h-4 w-4" /></Button></a>
                <a href="#work" className="text-zinc-700 hover:opacity-70 text-sm">See our work</a>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-zinc-200 shadow-xl overflow-hidden">
                <div className="h-full w-full grid place-items-center text-zinc-600">
                  <span className="text-sm">Add hero image or reel here</span>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 hidden md:block">
                <Card className="shadow-lg">
                  <CardContent className="p-4 flex items-center gap-3">
                    <Palette className="h-5 w-5" />
                    <div>
                      <p className="text-sm font-medium">Identity systems</p>
                      <p className="text-xs text-zinc-500">Color, type, motion</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }} variants={stagger}>
          <motion.div variants={fadeUp} className="flex items-end justify-between gap-6">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Selected work</h2>
            <a href="#contact" className="text-sm text-zinc-700 hover:opacity-70">Request case studies</a>
          </motion.div>

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map((n) => (
              <motion.div key={n} variants={fadeUp}>
                <Card className="hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <CardTitle><span className="inline-block h-2 w-2 mr-2 rounded-full bg-zinc-900" />Project {n}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="aspect-[4/3] rounded-xl bg-zinc-200" />
                    <p className="text-sm text-zinc-600">Short description of the project and outcome. Replace the gray box with a real thumbnail.</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Services */}
      <section id="services" className="bg-white border-y border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-semibold tracking-tight">Services</motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-zinc-600 max-w-2xl">
              High level, premium offerings shaped into clear outcomes. Scope packages on request.
            </motion.p>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { label: 'Branding', icon: Palette, blurb: 'Naming, voice, visual systems.' },
                { label: 'Identity', icon: PenTool, blurb: 'Logos, marks, style guides.' },
                { label: 'Strategy', icon: Sparkles, blurb: 'Positioning, audience, messaging.' },
                { label: 'Design', icon: Layout, blurb: 'Web, print, and product design.' },
                { label: 'Website', icon: Globe, blurb: 'Webflow or custom build with SEO.' },
                { label: 'Packaging', icon: Box, blurb: 'Labels, dielines, retail presence.' },
                { label: 'Campaigns', icon: Megaphone, blurb: 'Launch creative and ad kits.' },
                { label: 'Marketing', icon: Monitor, blurb: 'Landing pages and assets.' },
                { label: 'Content', icon: ImageIcon, blurb: 'Social kits, brand templates.' },
                { label: 'Visuals', icon: ImageIcon, blurb: 'Illustration and art direction.' },
                { label: 'Creative', icon: Sparkles, blurb: 'Concepting and direction.' },
                { label: 'Media', icon: Monitor, blurb: 'Reels, motion, and edits.' },
              ].map(({ label, icon: Icon, blurb }) => (
                <motion.div key={label} variants={fadeUp}>
                  <Card className="h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3">
                        <div className="h-10 w-10 rounded-xl bg-zinc-900 text-white grid place-items-center">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-medium text-lg">{label}</h3>
                          <p className="text-sm text-zinc-600 mt-1">{blurb}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-semibold tracking-tight">About</motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-zinc-600 max-w-2xl">
            ATRA Studios partners with brands that want clarity and standout creative. Senior craft with friendly process. Clear timelines and clean files.
          </motion.p>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {['Discovery and strategy','Design and iterate','Launch and support'].map((step, i) => (
              <motion.div key={step} variants={fadeUp}>
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle>{String(i+1).padStart(2, '0')} · {step}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-zinc-600">Short explainer for each phase. Replace this with your process details and deliverables.</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900 via-zinc-800 to-zinc-900" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <motion.div initial="hidden" whileInView="show" variants={stagger} className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div variants={fadeUp} className="text-white">
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">Got a launch coming up</h3>
              <p className="mt-2 text-zinc-300">Tell us what you are building and we will suggest a right sized engagement in 24 hours.</p>
            </motion.div>
            <motion.div variants={fadeUp} className="flex md:justify-end">
              <a href="#contact"><Button className="bg-white text-zinc-900 hover:bg-zinc-100">Start a project</Button></a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-semibold tracking-tight">Contact</motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-zinc-600 max-w-2xl">Tell us about your goals and timeline. We respond quickly.</motion.p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <motion.form variants={fadeUp} className="md:col-span-2 bg-white p-6 rounded-2xl border border-zinc-200" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <input className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm" placeholder="Name" />
                <input className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm" placeholder="Email" type="email" />
                <input className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm sm:col-span-2" placeholder="Company" />
                <textarea className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm sm:col-span-2" placeholder="Project details" rows={5} />
              </div>
              <div className="mt-4">
                <Button>Send inquiry</Button>
              </div>
            </motion.form>
            <motion.div variants={fadeUp} className="space-y-4">
              <Card>
                <CardContent className="p-5 flex items-center gap-3">
                  <Mail className="h-5 w-5" />
                  <a href="mailto:hello@atrastudios.com" className="text-sm">hello@atrastudios.com</a>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5 flex items-center gap-3">
                  <Instagram className="h-5 w-5" />
                  <a href="https://instagram.com/atrastudios" target="_blank" rel="noreferrer" className="text-sm">@atrastudios</a>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <p className="text-sm text-zinc-600">Prefer email over forms. Share links, deadlines, and budget range for a faster quote.</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-600">
          <p>© {new Date().getFullYear()} ATRA Studios. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:opacity-70">Privacy</a>
            <a href="#" className="hover:opacity-70">Terms</a>
            <a href="#" className="hover:opacity-70">Credits</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
