import Link from 'next/link';
import { ChatWidget } from "@/components/chat/ChatWidget";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-echo-base text-echo-text font-body overflow-x-hidden relative">
      {/* Floating orbs */}
      <div className="fixed w-[400px] h-[400px] rounded-full bg-echo-primary/[0.08] blur-[80px] top-[10%] -left-24 pointer-events-none z-0" />
      <div className="fixed w-[350px] h-[350px] rounded-full bg-echo-primary-bright/[0.06] blur-[80px] top-1/2 -right-20 pointer-events-none z-0" />
      <div className="fixed w-[300px] h-[300px] rounded-full bg-echo-accent/[0.05] blur-[80px] bottom-[10%] left-[30%] pointer-events-none z-0" />

      {/* Nav — centered split */}
      <nav className="fixed top-0 w-full z-50 py-5 px-6 md:px-12 flex justify-center items-center gap-8 md:gap-10 before:content-[''] before:absolute before:inset-0 before:bg-echo-base/80 before:backdrop-blur-xl before:-z-10">
        <Link href="https://zolentix.com" className="flex items-center gap-1.5 text-echo-text-muted text-[11px] font-mono no-underline hover:text-echo-primary transition-colors">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
          Zolentix
        </Link>
        <div className="hidden sm:flex gap-6">
          <a href="#flow" className="text-sm font-medium text-echo-text-muted no-underline hover:text-echo-text transition-colors">How it Works</a>
          <a href="#features" className="text-sm font-medium text-echo-text-muted no-underline hover:text-echo-text transition-colors">Features</a>
        </div>
        <span className="font-display font-black text-xl echo-gradient-text">Echo</span>
        <div className="hidden sm:flex gap-6">
          <a href="#compare" className="text-sm font-medium text-echo-text-muted no-underline hover:text-echo-text transition-colors">Compare</a>
          <a href="#cta" className="text-sm font-medium text-echo-text-muted no-underline hover:text-echo-text transition-colors">Get Started</a>
        </div>
      </nav>

      {/* Hero — split layout */}
      <section className="min-h-screen px-6 md:px-12 pt-40 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        <div>
          <h1 className="font-display font-black text-[clamp(40px,5vw,72px)] leading-[1.0] tracking-tight mb-6">
            Customer support that <span className="echo-gradient-text">never sleeps</span>
          </h1>
          <p className="text-lg leading-relaxed text-echo-text-muted max-w-lg mb-10">
            Echo uses AI to handle customer inquiries instantly, accurately, and in your brand&apos;s voice. Powered by your knowledge base, with human handoff when needed.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/admin" className="inline-flex items-center gap-2.5 py-4 px-8 rounded-2xl echo-gradient text-white font-semibold text-[15px] no-underline shadow-lg shadow-echo-primary/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-echo-primary/35 transition-all">
              Open Admin Console
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </Link>
            <a href="#flow" className="inline-flex items-center gap-2.5 py-4 px-8 rounded-2xl bg-white text-echo-text font-semibold text-[15px] no-underline border border-echo-border hover:bg-echo-surface-hover hover:-translate-y-0.5 transition-all">
              See How It Works
            </a>
          </div>
        </div>

        {/* Chat mockup */}
        <div className="bg-white rounded-3xl p-8 shadow-[0_24px_64px_rgba(0,0,0,0.08)] border border-echo-border relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-echo-primary via-echo-primary-bright to-echo-accent" />
          <div className="flex items-center gap-3 pb-5 border-b border-echo-border mb-5">
            <div className="w-9 h-9 rounded-full echo-gradient flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="2"/></svg>
            </div>
            <div>
              <div className="font-bold text-sm">Echo AI Assistant</div>
              <div className="text-[11px] text-echo-success flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-echo-success" />Online</div>
            </div>
          </div>
          <div className="flex flex-col gap-4 min-h-[280px]">
            <div className="self-end max-w-[85%] py-3 px-5 rounded-2xl rounded-br-sm echo-gradient text-white text-sm leading-relaxed">
              I need to change my subscription plan from Pro to Business
            </div>
            <div className="self-start max-w-[85%] py-3 px-5 rounded-2xl rounded-bl-sm bg-echo-surface-hover text-echo-text text-sm leading-relaxed">
              I can help you upgrade from Pro to Business. Your current billing cycle ends on Jan 15. The price difference is $29/mo. Want me to process the upgrade now, or schedule it for the next billing cycle?
            </div>
            <div className="self-end max-w-[85%] py-3 px-5 rounded-2xl rounded-br-sm echo-gradient text-white text-sm leading-relaxed">
              Process it now please
            </div>
            <div className="self-start max-w-[85%] py-3 px-5 rounded-2xl rounded-bl-sm bg-echo-surface-hover text-echo-text text-sm leading-relaxed">
              Done! Your plan is now Business. I&apos;ve sent a confirmation email. Is there anything else I can help with?
            </div>
            <div className="self-start flex gap-1 py-3 px-5">
              <span className="w-1.5 h-1.5 rounded-full bg-echo-text-muted animate-pulse" />
              <span className="w-1.5 h-1.5 rounded-full bg-echo-text-muted animate-pulse" style={{ animationDelay: '0.2s' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-echo-text-muted animate-pulse" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Wave divider */}
      <div className="w-full overflow-hidden leading-[0] relative z-10">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 md:h-20">
          <path d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,30 1440,40 L1440,80 L0,80Z" fill="#fff"/>
        </svg>
      </div>

      {/* How it Works */}
      <section className="bg-white px-6 md:px-12 py-24 md:py-32 relative z-10" id="flow">
        <h2 className="font-display font-black text-[clamp(32px,5vw,56px)] tracking-tight text-center mb-4">
          How Echo <span className="echo-gradient-text">works</span>
        </h2>
        <p className="text-center text-echo-text-muted text-lg max-w-lg mx-auto mb-16 md:mb-20">From question to resolution in seconds, not hours</p>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-0 items-center max-w-4xl mx-auto">
          {[
            { n: '1', title: 'Customer asks', desc: 'Via the chat widget on your site. Echo understands natural language.' },
            { n: '→' },
            { n: '2', title: 'AI processes', desc: 'Echo searches your knowledge base articles to build the right answer with citations.' },
            { n: '→' },
            { n: '3', title: 'Issue resolved', desc: 'Instant response with source citation. Complex issues route to humans with full context.' },
          ].map((step, i) => (
            step.title ? (
              <div key={i} className="text-center px-6 py-8">
                <div className="w-14 h-14 rounded-full echo-gradient text-white font-display font-black text-xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-echo-primary/20">
                  {step.n}
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-echo-text-muted leading-relaxed">{step.desc}</p>
              </div>
            ) : (
              <div key={i} className="text-center text-echo-text-muted text-2xl opacity-30 hidden md:block">→</div>
            )
          ))}
        </div>
      </section>

      {/* Compare */}
      <section className="bg-echo-surface-hover px-6 md:px-12 py-24 md:py-32 relative z-10" id="compare">
        <h2 className="font-display font-black text-[clamp(32px,5vw,48px)] tracking-tight text-center mb-16">
          Traditional vs <span className="echo-gradient-text">Echo</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_60px_1fr] gap-0 max-w-3xl mx-auto">
          <div className="bg-white rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none p-8 md:p-10 border border-echo-border">
            <h3 className="font-display font-bold text-lg mb-6">Traditional Support</h3>
            {['8-24 hour response time','$15-25 per ticket cost','Limited to business hours','Inconsistent quality','Can\'t scale instantly','Agent turnover costs'].map(item => (
              <div key={item} className="flex items-center gap-3 py-3 border-b border-echo-border/40 text-sm">
                <span className="text-echo-danger font-bold">×</span>{item}
              </div>
            ))}
          </div>
          <div className="hidden md:flex items-center justify-center font-display font-black text-echo-text-muted">VS</div>
          <div className="rounded-b-2xl md:rounded-r-2xl md:rounded-bl-none p-8 md:p-10 echo-gradient text-white">
            <h3 className="font-bold text-lg mb-6">Echo AI</h3>
            {['Instant response, 24/7','Knowledge-based answers','Always available','Consistent brand voice','Scales automatically','Gets smarter over time'].map(item => (
              <div key={item} className="flex items-center gap-3 py-3 border-b border-white/10 text-sm text-white/90">
                <span className="text-emerald-200 font-bold">✓</span>{item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white px-6 md:px-12 py-24 md:py-32 relative z-10" id="features">
        <h2 className="font-display font-black text-[clamp(32px,5vw,48px)] tracking-tight text-center mb-16">
          Built for <span className="echo-gradient-text">real support</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {[
            { title: 'Smart Conversations', desc: 'AI-powered responses grounded in your knowledge base. Every answer cites its source article.' },
            { title: 'Knowledge Base', desc: 'Create, edit, and organize support articles by category. The AI uses these to answer questions accurately.' },
            { title: 'Human Handoff', desc: 'When the bot can\'t resolve an issue, it hands off to your team with full conversation context.' },
            { title: 'Embeddable Widget', desc: 'Deploy with a single script tag. Works on any website, any framework. Customizable chat bubble.' },
            { title: 'Conversation History', desc: 'Full audit trail of every customer conversation. Search, filter, and review interactions.' },
            { title: 'Analytics Dashboard', desc: 'Track questions asked, deflection rates, handoffs, and resolution metrics in real-time.' },
          ].map(card => (
            <div key={card.title} className="bg-echo-surface-hover rounded-2xl p-9 border border-echo-border group hover:-translate-y-1.5 hover:shadow-lg hover:bg-white transition-all relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-echo-primary to-echo-primary-bright scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              <h3 className="font-display font-bold text-lg mb-2">{card.title}</h3>
              <p className="text-sm text-echo-text-muted leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Knowledge Engine */}
      <section className="bg-echo-surface-hover px-6 md:px-12 py-24 md:py-32 relative z-10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          <div>
            <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-echo-primary mb-4">Knowledge Engine</div>
            <h2 className="font-display font-black text-[clamp(28px,4vw,44px)] tracking-tight mb-5 leading-tight">
              Your articles.<br /><span className="echo-gradient-text">Every answer cited</span>
            </h2>
            <p className="text-base text-echo-text-muted leading-relaxed mb-8">Echo&apos;s knowledge base syncs with your curated support articles. Every AI response includes source citations so customers can verify and dive deeper.</p>
            <div className="space-y-2">
              {[
                { title: 'Source Citation', desc: 'Every response links to the article it draws from' },
                { title: '3 Conversation States', desc: 'Active, waiting on customer, resolved — tracked in real-time' },
                { title: 'Deflection Rate Tracking', desc: 'Measure exactly how many tickets AI resolves without humans' },
              ].map(item => (
                <div key={item.title} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-echo-border">
                  <div className="w-8 h-8 rounded-lg bg-echo-primary/[0.08] flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full echo-gradient" />
                  </div>
                  <div>
                    <div className="font-semibold text-[13px]">{item.title}</div>
                    <div className="text-[11px] text-echo-text-muted">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-8 border border-echo-border shadow-[0_16px_48px_rgba(0,0,0,0.06)]">
            <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-echo-text-muted mb-5">Knowledge Articles</div>
            <div className="space-y-1.5">
              {['Getting Started Guide','Billing & Subscription FAQ','Account Settings & Security','Integration Setup','Troubleshooting Common Issues'].map(title => (
                <div key={title} className="flex justify-between items-center py-2.5 px-4 rounded-lg bg-echo-surface-hover text-[13px]">
                  <span>{title}</span>
                </div>
              ))}
              <div className="text-center py-2 font-mono text-[11px] text-echo-text-muted">+ more articles</div>
            </div>
            <div className="mt-5 pt-5 border-t border-echo-border grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="font-display font-black text-2xl echo-gradient-text">AI</div>
                <div className="text-[11px] text-echo-text-muted">Powered resolution</div>
              </div>
              <div>
                <div className="font-display font-black text-2xl echo-gradient-text">24/7</div>
                <div className="text-[11px] text-echo-text-muted">Always available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embed CTA */}
      <section className="px-6 md:px-12 py-16 relative z-10">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl p-10 md:p-14 text-center border border-echo-border shadow-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-echo-primary/[0.03] to-echo-primary-bright/[0.03]" />
          <div className="relative">
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-4">Try Echo right now</h2>
            <p className="text-echo-text-muted mb-6 max-w-md mx-auto">Click the chat bubble in the bottom-right corner to see Echo in action.</p>
            <div className="inline-block bg-echo-surface-hover rounded-xl p-4 text-left max-w-md w-full border border-echo-border">
              <p className="text-echo-text-muted text-xs font-mono mb-2">Embed on your site:</p>
              <code className="text-echo-primary-bright text-sm break-all">
                {'<script src="https://echo.zolentix.com/widget.js"></script>'}
              </code>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-32 md:py-48 text-center relative z-10" id="cta">
        <h2 className="font-display font-black text-[clamp(40px,6vw,80px)] leading-[1.0] tracking-tight mb-6">
          Support that<br /><span className="echo-gradient-text">scales with you</span>
        </h2>
        <p className="text-lg text-echo-text-muted max-w-lg mx-auto mb-12">
          Deploy Echo on your site and start resolving customer questions instantly with AI — backed by your own knowledge base.
        </p>
        <Link href="/admin" className="inline-flex items-center gap-2.5 py-4 px-10 rounded-2xl echo-gradient text-white font-semibold text-base no-underline shadow-lg shadow-echo-primary/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-echo-primary/35 transition-all">
          Open Admin Console
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
        </Link>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-10 border-t border-echo-border flex flex-wrap items-center justify-between gap-4 bg-white relative z-10">
        <span className="font-display font-black text-base echo-gradient-text">Echo</span>
        <div className="flex gap-6">
          <a href="#flow" className="text-[13px] text-echo-text-muted no-underline hover:text-echo-text transition-colors">How it Works</a>
          <a href="#features" className="text-[13px] text-echo-text-muted no-underline hover:text-echo-text transition-colors">Features</a>
          <Link href="/admin" className="text-[13px] text-echo-text-muted no-underline hover:text-echo-text transition-colors">Admin</Link>
        </div>
        <span className="font-mono text-[11px] text-echo-text-muted">© 2026 Echo AI. Built with Next.js, TypeScript, Prisma</span>
      </footer>

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  );
}
