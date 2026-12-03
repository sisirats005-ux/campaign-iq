'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRightIcon, BotIcon, CheckIcon, TrendingUpIcon, ZapIcon } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 backdrop-blur supports-[backdrop-filter]:bg-background/95">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <span className="text-sm font-bold">CQ</span>
            </span>
            <span>CampaignIQ</span>
          </Link>
          <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/dashboard" />}>
              Dashboard
              <ArrowRightIcon className="size-3.5 ml-1" />
            </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-4 py-20 md:py-32">
        <div className="max-w-2xl text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6 text-balance">
            AI-powered customer engagement at scale
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-balance max-w-xl mx-auto">
            Automate campaigns, segment audiences, and measure ROI in real time. CampaignIQ's AI copilot learns from your data and suggests winning strategies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="w-full sm:w-auto" nativeButton={false} render={<Link href="/dashboard" />}>
                Enter Dashboard
                <ArrowRightIcon className="size-4 ml-2" />
              </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto" nativeButton={false} render={<a href="#features" />}>
              Learn More
            </Button>
          </div>

          {/* Feature callout */}
          <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-4 py-2 text-sm">
            <TrendingUpIcon className="size-4 text-primary" />
            <span>12 active campaigns • 342.6K attributed revenue • 5.8x blended ROI</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border px-4 py-20 md:py-32 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-16 text-center text-balance">
            Built for marketing teams that scale
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                <BotIcon className="size-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">AI Copilot</h3>
              <p className="text-sm text-muted-foreground">
                Describe your goal. The copilot drafts campaigns, suggests segments, and recommends winning messages.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                <ZapIcon className="size-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Instant Automations</h3>
              <p className="text-sm text-muted-foreground">
                Trigger workflows on customer behavior. Nurture, win-back, and upsell on autopilot with built-in safeguards.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                <TrendingUpIcon className="size-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Real-Time Analytics</h3>
              <p className="text-sm text-muted-foreground">
                Watch campaigns live. Measure ROI by segment, channel, and audience. AI surfaces trends you&apos;d miss.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                <CheckIcon className="size-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Human Approval</h3>
              <p className="text-sm text-muted-foreground">
                Every AI-generated campaign waits for your sign-off. You stay in control while AI does the heavy lifting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 py-20 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">$342.6K</div>
              <p className="text-muted-foreground">Attributed revenue in 30 days</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">5.8x</div>
              <p className="text-muted-foreground">Blended ROI across campaigns</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">52.4%</div>
              <p className="text-muted-foreground">Average engagement rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border px-4 py-20 md:py-32 bg-muted/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 text-balance">
            Ready to automate engagement?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-balance">
            Enter CampaignIQ today. No credit card. Your first campaign is on us.
          </p>
          <Button size="lg" className="w-full sm:w-auto" nativeButton={false} render={<Link href="/dashboard" />}>
              Get Started
              <ArrowRightIcon className="size-4 ml-2" />
            </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-12 text-center text-sm text-muted-foreground">
        <p>&copy; 2026 CampaignIQ. AI engagement platform for modern marketing.</p>
      </footer>
    </div>
  )
}
