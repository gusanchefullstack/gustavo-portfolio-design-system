import { useLayoutEffect, useRef } from 'react'
import { siGithub, siFigma, siClaudecode, siModelcontextprotocol, siVitest, siVercel, siGooglecloud } from 'simple-icons'
import { siAmazonaws } from 'simple-icons-legacy'

export function Mark({ icon, size = 20 }: { icon: { path: string }; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className="shrink-0"><path d={icon.path} /></svg>
}

function AiCube() {
  return <g>
    <path d="M0-10 30 0 0 10-30 0Z" stroke="var(--decor)" strokeWidth="1" />
    <g filter="url(#cube-shadow)">
      <path d="M-22-17 0-10V7L-22 0Z" fill="var(--panel)" />
      <path d="M0-10 22-17V0L0 7Z" fill="var(--tint)" />
      <path d="M0-24 22-17 0-10-22-17Z" fill="var(--page)" />
    </g>
    <text transform="translate(11 -5) skewY(-18)" y="3.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)" stroke="none">AI</text>
  </g>
}

export function BlueprintArtwork() {
  const shadow = { floodColor: 'var(--decor)', floodOpacity: 'var(--illustration-shadow-opacity)' }
  return <svg role="img" aria-label="Interface, application, and infrastructure layers, each with an AI cube at its center." viewBox="0 0 340 340" className="mx-auto block aspect-square w-full max-w-[340px] font-sans" fill="none">
    <defs>
      <pattern id="blueprint-grid" width="24" height="24" patternUnits="userSpaceOnUse" x="2" y="2"><rect width="24" height="24" fill="var(--page)" /><path d="M24 0H0V24" stroke="var(--line)" /></pattern>
      <filter id="layer-shadow" x="-15%" y="-20%" width="135%" height="150%" colorInterpolationFilters="sRGB"><feDropShadow dx="0" dy="4" stdDeviation="3" style={shadow} /></filter>
      <filter id="cube-shadow" x="-25%" y="-25%" width="160%" height="175%" colorInterpolationFilters="sRGB"><feDropShadow dx="0" dy="2" stdDeviation="1.5" style={shadow} /></filter>
    </defs>
    <rect x="2" y="2" width="336" height="336" fill="url(#blueprint-grid)" stroke="var(--line)" />
    <path d="M2 18V2h16m304 0h16v16M2 322v16h16m304 0h16v-16" stroke="var(--accent)" strokeWidth="1.35" />
    <g stroke="var(--accent)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {[{ y: 254, label: 'Infrastructure', width: 70 }, { y: 158, label: 'Application' }, { y: 62, label: 'Interface' }].map(({ y, label, width }) => <g key={label}>
        <path d={`M170 ${y - 30} 264 ${y}v24l-94 30-94-30v-24Z`} fill="url(#blueprint-grid)" filter="url(#layer-shadow)" />
        <g transform={`translate(170 ${y})`}>
          <path d="m-94 0 94 30L94 0M0 30v24" />
          <text transform="translate(-47 27) skewY(18)" y="4" textAnchor="middle" fontSize="13" fontWeight="700" style={{ fontVariantCaps: 'all-small-caps' }} textLength={width} lengthAdjust={width ? 'spacingAndGlyphs' : undefined} stroke="none" fill="var(--accent)">{label}</text>
          <AiCube />
        </g>
      </g>)}
    </g>
  </svg>
}

const stages = [
  { id: '01 / Spec', title: 'Ideas / Specs', detail: 'Turn the idea into a spec with GitHub Spec Kit.', marks: [siGithub] },
  { id: '02A / Interface', title: 'Figma Design', detail: 'Map the user experience and design the interface.', marks: [siFigma] },
  { id: '02B / Architecture', title: 'Systems Design', detail: 'Define the architecture, data flows, and interfaces.', marks: [] },
  { id: '03 / Build', title: 'Claude Code', detail: 'Bring both designs together in code and review the implementation.', marks: [siClaudecode, siModelcontextprotocol] },
  { id: '04 / Verify', title: 'Test', detail: 'Verify that the implementation behaves as intended.', marks: [siVitest] },
  { id: '05 / Ship', title: 'Deployment in Production', detail: 'Ship to Vercel, AWS, or Google Cloud.', marks: [siVercel, siAmazonaws, siGooglecloud] },
]

function Node({ stage, branch = false }: { stage: typeof stages[number]; branch?: boolean }) {
  return <div className="flex min-h-[var(--node-height,0px)] min-w-0 flex-col justify-center border border-line bg-panel shadow-illustration lg:landscape:justify-start">
    <div data-node-content className={`flex min-w-0 gap-1.5 px-2.5 py-2 sm:px-3 lg:landscape:flex-col lg:landscape:items-start ${branch ? 'flex-col' : 'flex-wrap items-center justify-between'}`}>
      <div className="min-w-0 flex-1 [overflow-wrap:anywhere]"><p className="mb-1 font-mono text-sm leading-snug text-accent">{stage.id}</p><h4 className="font-bold leading-snug">{stage.title}</h4><p className="mt-0.5 text-sm leading-5 text-sub">{stage.detail}</p></div>
      <div className="flex flex-wrap gap-1.5 text-accent">{stage.marks.map(mark => <span key={mark.slug} title={mark.title} className="grid size-7 place-items-center border border-line bg-page"><Mark icon={mark} size={18} /></span>)}{!stage.marks.length && <span className="grid size-7 place-items-center border border-line bg-page"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5" /></svg></span>}</div>
    </div>
  </div>
}

function Trace({ kind, horizontal = false }: { kind: 'split' | 'join' | 'straight'; horizontal?: boolean }) {
  const path = horizontal ? (kind === 'split' ? 'M0 50H14M14 25V75M14 25H28M14 75H28' : kind === 'join' ? 'M0 25H14M0 75H14M14 25V75M14 50H28' : 'M0 50H28') : (kind === 'split' ? 'M50 0V14M25 14H75M25 14V28M75 14V28' : kind === 'join' ? 'M25 0V14M75 0V14M25 14H75M50 14V28' : 'M50 0V28')
  return <div aria-hidden="true" className={horizontal ? `pointer-events-none absolute inset-y-0 hidden w-7 text-accent lg:landscape:block ${kind === 'split' ? 'right-full' : 'left-full'}` : 'relative h-7 text-accent lg:landscape:hidden'}>
    <svg className="block size-full" viewBox={horizontal ? '0 0 28 100' : '0 0 100 28'} preserveAspectRatio="none" fill="none" stroke="currentColor"><path d={path} vectorEffect="non-scaling-stroke" /></svg>
    {(horizontal ? kind === 'split' ? ['top-1/4', 'top-3/4'] : ['top-1/2'] : kind === 'split' ? ['left-1/4', 'left-3/4'] : ['left-1/2']).map(position => <span key={position} className={`absolute size-2 border-r border-b border-current ${position} ${horizontal ? 'right-0.5 -translate-y-1/2 -rotate-45' : 'bottom-0.5 -translate-x-1/2 rotate-45'}`} />)}
  </div>
}

export function ProcessCircuit() {
  const listRef = useRef<HTMLOListElement>(null)
  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const nodes = Array.from(list.querySelectorAll<HTMLElement>('[data-node-content]'))
    const resize = () => list.style.setProperty('--node-height', `${Math.ceil(Math.max(...nodes.map(node => node.getBoundingClientRect().height))) + 2}px`)
    resize()
    const observer = new ResizeObserver(resize)
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])
  return <div className="mx-auto max-w-[34rem] rounded-xl border border-line bg-tint bg-[radial-gradient(circle,var(--line)_1px,transparent_1px)] bg-size-[16px_16px] p-3 sm:p-6 lg:landscape:max-w-none">
    <p className="mb-5 border-b border-line pb-3 text-sm font-semibold tracking-[.16em] text-accent uppercase">From spec to production</p>
    <ol role="list" ref={listRef} className="lg:landscape:grid lg:landscape:grid-cols-[1fr_1.1fr_1fr_1fr_1.15fr] lg:landscape:items-center lg:landscape:gap-7">
      <li className="min-w-0"><div className="mx-auto max-w-sm"><Node stage={stages[0]} /></div><Trace kind="split" /></li>
      <li className="relative min-w-0"><Trace kind="split" horizontal /><ul role="list" aria-label="Parallel design tracks" className="grid grid-cols-2 gap-2 lg:landscape:grid-cols-1 lg:landscape:grid-rows-2 lg:landscape:gap-3">{stages.slice(1, 3).map(stage => <li key={stage.id} className="min-w-0"><Node stage={stage} branch /></li>)}</ul><Trace kind="join" /><Trace kind="join" horizontal /></li>
      {stages.slice(3).map((stage, i) => <li key={stage.id} className="relative min-w-0"><div className="mx-auto max-w-sm"><Node stage={stage} /></div>{i < 2 && <><Trace kind="straight" /><Trace kind="straight" horizontal /></>}</li>)}
    </ol>
  </div>
}
