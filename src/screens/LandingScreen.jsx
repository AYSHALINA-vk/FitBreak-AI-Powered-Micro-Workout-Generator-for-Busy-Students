import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  Clock3,
  Hand,
  House,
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
    <a aria-label="GestureFit home" className="inline-flex items-center gap-2.5" href="#top">
      <span className="grid size-11 place-items-center rounded-2xl bg-lime text-bg">
        <Hand aria-hidden="true" size={22} strokeWidth={2.7} />
      </span>
      <span className="text-xl font-bold tracking-tight text-text">Gesture<span className="text-lime">Fit</span></span>
    </a>
  )
}

export default function LandingScreen({ onProgress, onStart }) {
  return (
    <main id="top" className="min-h-svh overflow-hidden bg-bg pb-28 sm:pb-0">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Brand />
        <div className="hidden items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-base text-muted sm:flex">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-lime" />
          Movement, made clear
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button aria-label="View progress dashboard" className="min-h-12 px-3 text-xs sm:min-h-12 sm:px-4" onClick={onProgress} variant="ghost">
            <BarChart3 aria-hidden="true" size={16} />
            <span className="hidden sm:inline">Progress</span>
          </Button>
          <Button className="min-h-12 px-4 text-xs sm:min-h-12 sm:px-5" onClick={onStart}>
            Start now <ArrowRight aria-hidden="true" size={15} />
          </Button>
        </div>
      </header>

      <section className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pb-20 pt-8 sm:px-8 sm:pt-12 md:grid-cols-[1fr_0.92fr] md:gap-8 lg:min-h-[650px] lg:px-12 lg:pb-24 lg:pt-10">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[0.06] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-lime">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-lime shadow-lime/40" />
            VISUAL MOVEMENT, MADE CLEAR
          </div>
          <h1 className="max-w-[12ch] text-[clamp(3.5rem,7.1vw,6.4rem)] font-semibold leading-[0.96] tracking-[-0.075em] text-text">
            Every movement deserves to be understood.
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-muted">
            Clear exercise steps and a fully visual timer make every routine easier to follow, at your pace.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button className="min-h-14 px-7 text-sm" onClick={onStart}>
              Start <ArrowRight aria-hidden="true" size={17} />
            </Button>
            <span className="text-center text-base text-muted sm:pl-2 sm:text-left">
              Exercise with clear visual guidance.
            </span>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6 text-lg font-medium text-text/90">
            <span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-lime" />Instructions you can see</span>
            <span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-lime" />No audio required</span>
          </div>
        </div>

        <div aria-label="Visual movement guidance" className="relative mx-auto w-full max-w-[530px] md:ml-auto" role="img">
          <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-lime/[0.08] blur-3xl" />
          <div className="landing-illustration relative aspect-[0.98] overflow-hidden rounded-[2.5rem] border border-border/80 shadow-2xl sm:rounded-[3rem]">
            <div aria-hidden="true" className="absolute inset-0 landing-illustration-lines" />
            <div className="absolute left-6 top-6 rounded-full border border-border/80 bg-bg/50 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted backdrop-blur sm:left-8 sm:top-8">
              A moment for you
            </div>
            <div aria-hidden="true" className="absolute left-1/2 top-[47%] aspect-square w-[66%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/10">
              <div className="absolute inset-[11%] rounded-full border border-lime/20 shadow-lime/10" />
              <div className="absolute inset-[23%] grid place-items-center rounded-full border border-lime/30 bg-lime/[0.035] shadow-lime/10">
                <Hand className="h-[48%] w-[48%] text-lime drop-shadow-xl" strokeWidth={1.15} />
              </div>
              <span className="absolute right-[7%] top-[17%] size-2 rounded-full bg-lime shadow-lime/40" />
              <span className="absolute bottom-[12%] left-[12%] size-1.5 rounded-full bg-text/70" />
            </div>
            <div className="absolute bottom-6 left-5 right-5 rounded-[1.5rem] border border-border/80 bg-bg/70 p-4 backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8 sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">GestureFit</p>
                  <p className="mt-1 text-lg font-semibold tracking-tight text-text sm:text-xl">Movement, understood.</p>
                </div>
                <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-lime text-bg">
                  <ArrowRight aria-hidden="true" size={20} />
                </div>
              </div>
            </div>
            <div className="absolute right-4 top-[24%] hidden rounded-2xl border border-border/80 bg-card/90 px-4 py-3 shadow-xl backdrop-blur md:block lg:right-6">
              <p className="text-[10px] uppercase tracking-widest text-muted">Your space</p>
              <p className="mt-1 text-lg font-semibold text-text">Your pace</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="why-gesturefit" className="border-t border-border bg-bg px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lime">Accessible by design</p>
              <h2 id="why-gesturefit" className="mt-3 text-2xl font-semibold tracking-tight text-text sm:text-3xl">Move with confidence.</h2>
            </div>
            <p className="max-w-sm text-lg leading-7 text-muted">Visual instructions help keep each movement easy to understand, from start to finish.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <Card className="group p-5 transition-colors duration-200 hover:border-muted sm:p-6" key={title}>
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-2xl border border-lime/15 bg-lime/[0.07] text-lime">
                    <Icon aria-hidden="true" size={19} />
                  </span>
                  <span className="pt-1 text-xs tabular-nums text-muted/60">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-text">{title}</h3>
                <p className="mt-2 max-w-xs text-lg leading-7 text-muted">{description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <footer className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-5 py-6 text-base text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <Brand />
        <p>Every movement deserves to be understood.</p>
      </footer>
    </main>
  )
}
