import { PremiereChrome } from './components/PremiereChrome'
import { Panel } from './components/Panel'
import { ChangeRail } from './components/ChangeRail'

export default function App() {
  return (
    <div className="min-h-full bg-[#0d0d0f] text-white">
      {/* honest banner */}
      <div className="border-b border-white/10 bg-[#19154E]/40 px-4 py-2 text-center">
        <p className="text-[11px] leading-snug text-white/70 sm:text-[12px]">
          Unsolicited UX redesign concept of the FireCut panel — interactive prototype by{' '}
          <span className="font-semibold text-white/90">Tobias Brown</span>. Concept
          exploration, not affiliated with FireCut.
        </p>
      </div>

      <div className="mx-auto max-w-[1320px] px-3 py-4 sm:px-5 sm:py-6">
        {/* heading */}
        <div className="mb-4 flex flex-col gap-1 sm:mb-5">
          <h1 className="text-[18px] font-bold tracking-tight sm:text-[22px]">
            FireCut panel — result-first redesign
          </h1>
          <p className="max-w-2xl text-[12px] leading-snug text-white/55 sm:text-[13px]">
            The redesigned panel docked inside Premiere Pro. Try the flagship Silence
            tool: hit <span className="text-accent">Analyze &amp; cut silences</span>, then
            drag the <span className="text-accent">Sensitivity</span> slider to re-preview
            cuts on the mini-timeline live.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-5">
          {/* editor frame */}
          <div className="min-w-0 flex-1">
            <div className="h-[560px] sm:h-[620px] lg:h-[680px]">
              <PremiereChrome panel={<Panel />} />
            </div>
            <p className="mt-2 text-center text-[10px] text-white/35 md:hidden">
              The full editor chrome shows on wider screens — the panel is centered here
              for mobile.
            </p>
          </div>

          {/* annotations rail */}
          <ChangeRail />
        </div>

        <footer className="mt-8 border-t border-white/10 pt-4 text-center text-[11px] text-white/40">
          Built with React + TypeScript + Tailwind · A product/UX work sample by Tobias
          Brown
        </footer>
      </div>
    </div>
  )
}
