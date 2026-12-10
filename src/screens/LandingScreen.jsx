import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  Clock3,
  Footprints,
  House,
  PersonStanding,
} from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'

const benefits = [
  {
    icon: Clock3,
    title: 'Short by design',
    description: 'Choose a 5, 10, or 15-minute movement break.',
  },
  {
    icon: House,
    title: 'Fits your space',
    description: 'Move at your desk, in your room, at home, or at the gym.',
  },
  {
    icon: BookOpenCheck,
    title: 'Easy to follow',
    description: 'Clear instructions keep your focus on the movement.',
  },
]

function Brand() {
  return (
    <a aria-label="FitBreak home" className="inline-flex items-center gap-2.5" href="#top">
      <span className="grid size-10 place-items-center rounded-2xl bg-accent text-canvas">
        <Footprints aria-hidden="true" size={22} strokeWidth={2.7} />
      </span>
      <span className="text-xl font-bold tracking-tight text-copy">
        Fit<span className="text-accent">Break</span>
      </span>
    </a>
  )
}

export default function LandingScreen({ onProgress, onStart }) {
  return (
    <main id="top" className="min-h-svh overflow-hidden bg-canvas">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Brand />
        <div className="hidden items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-xs text-muted sm:flex">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          Made for busy study days
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button aria-label="View progress dashboard" className="min-h-10 px-3 text-xs sm:min-h-11 sm:px-4" onClick={onProgress} variant="ghost">
            <BarChart3 aria-hidden="true" size={16} />
            <span className="hidden sm:inline">Progress</span>
          </Button>
          <Button className="min-h-10 px-4 text-xs sm:min-h-11 sm:px-5" onClick={onStart}>
            Start now <ArrowRight aria-hidden="true" size={15} />
          </Button>
        </div>
      </header>

      <section className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pb-20 pt-8 sm:px-8 sm:pt-12 md:grid-cols-[1fr_0.92fr] md:gap-8 lg:min-h-[650px] lg:px-12 lg:pb-24 lg:pt-10">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.06] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_2px_rgba(198,255,61,0.55)]" />
            Your study break, reimagined
          </div>
          <h1 className="max-w-[11ch] text-[clamp(3.5rem,7.1vw,6.4rem)] font-semibold leading-[0.96] tracking-[-0.075em] text-copy">
            Small breaks.
            <br />
            <span className="text-accent">Better health.</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-muted sm:text-lg sm:leading-8">
            A little movement can fit between classes, study sessions, and everything else on your day.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button className="min-h-14 px-7 text-sm" onClick={onStart}>
              Start your break <ArrowRight aria-hidden="true" size={17} />
            </Button>
            <span className="text-center text-xs text-muted sm:pl-2 sm:text-left">
              No gym. No long routine. Just a fresh start.
            </span>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6 text-xs font-medium text-copy/80 sm:text-sm">
            <span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-accent" />5, 10, or 15 minutes</span>
            <span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-accent" />Made for small spaces</span>
          </div>
        </div>

        <div aria-label="A little movement goes a long way" className="relative mx-auto w-full max-w-[530px] md:ml-auto" role="img">
          <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-accent/[0.08] blur-3xl" />
          <div className="relative aspect-[0.98] overflow-hidden rounded-[2.5rem] border border-white/10 bg-[radial-gradient(ellipse_at_50%_42%,rgba(198,255,61,0.12),transparent_48%),linear-gradient(145deg,#1b282b_0%,#111a22_56%,#17201d_100%)] shadow-[0_35px_100px_rgba(0,0,0,0.35)] sm:rounded-[3rem]">
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(145deg,transparent_43%,rgba(198,255,61,0.08)_43.2%,transparent_43.7%)]" />
            <div className="absolute left-6 top-6 rounded-full border border-white/10 bg-canvas/50 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted backdrop-blur sm:left-8 sm:top-8">
              A moment for you
            </div>
            <div aria-hidden="true" className="absolute left-1/2 top-[47%] aspect-square w-[66%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/10">
              <div className="absolute inset-[11%] rounded-full border border-accent/20 shadow-[0_0_60px_rgba(198,255,61,0.08),inset_0_0_60px_rgba(198,255,61,0.04)]" />
              <div className="absolute inset-[23%] grid place-items-center rounded-full border border-accent/30 bg-accent/[0.035] shadow-[0_0_50px_rgba(198,255,61,0.09)]">
                <PersonStanding className="h-[58%] w-[58%] text-accent drop-shadow-[0_0_18px_rgba(198,255,61,0.34)]" strokeWidth={1.15} />
              </div>
              <span className="absolute right-[7%] top-[17%] size-2 rounded-full bg-accent shadow-[0_0_16px_4px_rgba(198,255,61,0.42)]" />
              <span className="absolute bottom-[12%] left-[12%] size-1.5 rounded-full bg-copy/70" />
            </div>
            <div className="absolute bottom-6 left-5 right-5 rounded-[1.5rem] border border-white/10 bg-canvas/70 p-4 backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8 sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Small break, big reset</p>
                  <p className="mt-1 text-lg font-semibold tracking-tight text-copy sm:text-xl">Make room to move.</p>
                </div>
                <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-canvas">
                  <ArrowRight aria-hidden="true" size={20} />
                </div>
              </div>
            </div>
            <div className="absolute right-4 top-[24%] hidden rounded-2xl border border-white/10 bg-surface/90 px-4 py-3 shadow-xl backdrop-blur md:block lg:right-6">
              <p className="text-[10px] uppercase tracking-widest text-muted">Your space</p>
              <p className="mt-1 text-sm font-semibold text-copy">Your pace</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="why-fitbreak" className="border-t border-line bg-[#0d141b] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Movement that fits your day</p>
              <h2 id="why-fitbreak" className="mt-3 text-2xl font-semibold tracking-tight text-copy sm:text-3xl">A better break starts small.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted">FitBreak makes it easier to step away from the screen and get moving.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <Card className="group p-5 transition-colors duration-200 hover:border-white/20 sm:p-6" key={title}>
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-2xl border border-accent/15 bg-accent/[0.07] text-accent">
                    <Icon aria-hidden="true" size={19} />
                  </span>
                  <span className="pt-1 text-xs tabular-nums text-muted/60">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-base font-semibold text-copy">{title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-muted">{description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <footer className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <Brand />
        <p>Small breaks. Better health.</p>
      </footer>
    </main>
  )
}
