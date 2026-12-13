import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { siGithub, siX, siBluesky, siDevdotto, siFrontendmentor, siFigma, siClaudecode, siModelcontextprotocol, siVitest, siVercel, siGooglecloud, siTypescript } from 'simple-icons'
import { siLinkedin, siAmazonaws } from 'simple-icons-legacy'
import { BlueprintArtwork, Mark, ProcessCircuit } from './patterns'

const groups = [['foundations', 'Foundations'], ['components', 'Components & states'], ['iconography', 'Iconography'], ['patterns', 'Signature patterns'], ['responsive', 'Responsive layouts']] as const
const colors = [
  ['page', 'Background', '#0E0E52', '#F5F8FC'], ['panel', 'Surface', '#150578', '#FFFFFF'], ['tint', 'Tint', '#151563', '#E6F1F9'], ['ink', 'Primary text', '#F5F8FC', '#0E0E52'], ['sub', 'Secondary text', '#D6E2F0', '#150578'], ['quiet', 'Muted text', '#A9BDD6', '#53537F'], ['line', 'Border / grid', '#23316E', '#CAD6E8'], ['accent', 'Accent / focus', '#78C0E0', '#192BC2'], ['onaccent', 'Text on accent', '#0E0E52', '#F5F8FC'], ['decor', 'Illustration / shadow', '#449DD1', '#449DD1'], ['danger', 'Validation error', '#FFB5C8', '#A01E42'],
]
const marks = [siLinkedin, siGithub, siX, siBluesky, siDevdotto, siFrontendmentor, siFigma, siClaudecode, siModelcontextprotocol, siVitest, siVercel, siAmazonaws, siGooglecloud, siTypescript]
const icons = {
  Arrow: 'M4 12h15m-6-6 6 6-6 6', External: 'M6 18 18 6M8 6h10v10', Check: 'm5 12 4 4L19 6', Mail: 'M3 5h18v14H3zM3 6l9 7 9-7', Copy: 'M8 8h12v12H8zM16 4H4v12', Menu: 'M4 7h16M4 12h16M4 17h16', Close: 'm6 6 12 12M18 6 6 18', Code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18', Sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z', Moon: 'M20.5 14A8.7 8.7 0 0 1 10 3.5 8.8 8.8 0 1 0 20.5 14Z',
}
const panel = 'rounded-xl border border-line bg-panel'
const label = 'text-sm font-semibold tracking-[.16em] text-accent uppercase'
const control = 'w-full rounded-lg border border-line bg-page px-4 py-3 text-[17px] text-ink placeholder:text-quiet aria-invalid:border-danger'
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold'

function Icon({ name }: { name: keyof typeof icons }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]} /></svg>
}

function Section({ index, children }: { index: number; children: ReactNode }) {
  const [id, title] = groups[index]
  return <section id={id} aria-labelledby={`${id}-title`} className="mb-12 scroll-mt-24 border-t border-line pt-6"><p className={`${label} mb-2`}>Reference / {String(index + 1).padStart(2, '0')}</p><h2 id={`${id}-title`} className="mb-5 text-3xl font-bold tracking-tight">{title}</h2>{children}</section>
}

export default function App() {
  const [light, setLight] = useState(false)
  useEffect(() => { document.documentElement.dataset.theme = light ? 'light' : 'dark' }, [light])
  return <>
    <a href="#main" className="sr-only z-30 rounded-xl bg-accent px-4 py-3 font-bold text-onaccent focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
    <header className="sticky top-0 z-20 border-b border-line bg-page"><div className="mx-auto flex min-h-[72px] max-w-[1184px] items-center justify-between gap-3 px-6 md:px-8"><a href="#main" className="inline-flex min-h-11 items-center gap-2 rounded-sm font-bold"><span className="grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-tint text-sm text-accent">GS</span>Gustavo Sanchez</a><button type="button" onClick={() => setLight(value => !value)} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-line text-accent hover:bg-tint"><Icon name={light ? 'Moon' : 'Sun'} /></button></div></header>
    <main id="main" className="mx-auto max-w-[1184px] scroll-mt-24 px-6 py-12 md:px-8 md:py-16">
      <p className={label}>Design reference / Final draft</p><h1 className="mt-4 text-[clamp(2.65rem,6vw,4.75rem)] leading-[1.04] font-bold tracking-[-.06em]">Design system</h1>
      <p className="mt-4 max-w-[68ch] text-[17px] leading-[1.65] text-sub">The foundations, reusable components, and responsive patterns of Gustavo Sanchez’s final portfolio draft.</p>
      <nav aria-label="Design system sections" className={`${panel} my-8 flex flex-wrap gap-x-4 p-4`}>{groups.map(([id, name]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center rounded-sm text-sm font-bold text-accent hover:underline">{name}</a>)}</nav>
      <Section index={0}>
        <h3 className="mb-3 text-xl font-bold">Color tokens</h3><div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{colors.map(([token, role, dark, day]) => <div className={`${panel} p-4`} key={token}><p className="text-sm font-bold">{role}</p><code className="text-sm text-quiet">--{token}</code>{[['Dark', dark], ['Light', day]].map(([mode, value]) => <p key={mode} className="mt-2 flex flex-wrap items-center gap-2 text-sm text-sub"><span aria-hidden="true" className="size-5 rounded border border-line" style={{ background: value }} />{mode} · {value}</p>)}</div>)}</div>
        <div className="grid gap-3 sm:grid-cols-2"><div className={`${panel} p-5`}><h3 className="mb-3 text-xl font-bold">Typography</h3><p className="text-5xl font-bold tracking-tight">Raleway</p><p className="mt-3 text-2xl font-bold">Section heading</p><p className="mt-3 text-[17px] leading-[1.65] text-sub">Body · 17 px / 1.65</p><p className={`${label} mt-3`}>Label · 14 px</p></div><div className={`${panel} p-5`}><h3 className="mb-3 text-xl font-bold">Spacing, shape &amp; depth</h3><div className="grid gap-2">{[8,16,24,32,48,64].map(n => <p key={n} className="flex items-center gap-3 text-sm"><span aria-hidden="true" className="h-2 rounded-full bg-accent" style={{ width: n }} />{n} px</p>)}</div><p className="mt-4 text-sm leading-relaxed text-sub">Cards and buttons share a 12 px radius. Badges use pill shapes. The blueprint and circuit boxes use a soft blue shadow.</p></div></div>
      </Section>
      <Section index={1}>
        <div className={`${panel} mb-4 p-5`}><h3 className="mb-3 text-xl font-bold">Actions &amp; navigation</h3><div className="flex flex-wrap items-center gap-3"><a href="#form-states" className={`${button} bg-accent text-onaccent hover:bg-ink hover:text-page`}>Primary <Icon name="Arrow" /></a><a href="#form-states" className={`${button} border border-line bg-page hover:border-accent`}>Secondary</a><a href="#form-states" className={`${button} text-accent hover:bg-tint`}>Ghost</a><a href="#cards" className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-bold text-accent hover:underline">Text link <Icon name="Arrow" /></a><span className="rounded-full border border-line px-2.5 py-1 text-xs font-semibold text-accent uppercase">AI</span></div><p className="mt-3 text-sm text-quiet">Buttons and icons have 44 px minimum targets and a visible keyboard focus ring.</p></div>
        <div id="form-states" className={`${panel} mb-4 scroll-mt-24 p-5`}><h3 className="mb-3 text-xl font-bold">Form fields &amp; feedback</h3><div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-2 text-sm font-bold">Name<input className={control} placeholder="Your name" /></label><label className="grid gap-2 text-sm font-bold">Email<input type="email" className={control} placeholder="you@example.com" aria-invalid="true" aria-describedby="email-example-error" /><span id="email-example-error" className="text-sm text-danger">Enter a valid email address.</span></label><label className="grid gap-2 text-sm font-bold">Message<textarea className={control} rows={4} placeholder="Tell me what you are trying to ship." /></label><div><p className="mb-2 text-sm font-bold">Focus state</p><input aria-label="Focus ring example" readOnly value="Focus ring preview" className={`${control} outline-2 outline-offset-2 outline-accent`} /><p className="mt-4 flex items-center gap-2 text-sm font-bold text-accent"><Icon name="Check" />Success state</p></div></div></div>
        <h3 id="cards" className="mb-3 scroll-mt-24 text-xl font-bold">Content cards</h3><div className="grid gap-3 sm:grid-cols-2">{[['Artifact / Sample', 'Project case study', 'Summarize a problem, an implementation choice, and the outcome.'], ['Writing / Sample', 'Engineering field note', 'Use an editorial heading and short excerpt to introduce a post.']].map(([kind, title, copy]) => <article className={`${panel} p-5`} key={kind}><p className={label}>{kind}</p><h4 className="mt-2 text-2xl font-bold tracking-tight">{title}</h4><p className="mt-2 text-sm leading-relaxed text-sub">{copy}</p></article>)}</div>
      </Section>
      <Section index={2}>
        <h3 className="mb-3 text-xl font-bold">Interface icons</h3><div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">{(Object.keys(icons) as (keyof typeof icons)[]).map(name => <div className={`${panel} flex min-h-14 items-center gap-2 p-3 text-sm text-accent`} key={name}><Icon name={name} />{name}</div>)}</div>
        <h3 className="mb-3 text-xl font-bold">Brand marks</h3><p className="mb-4 text-sm text-sub">Original brand shapes, rendered in the current theme’s accent color.</p><div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">{marks.map(mark => <div key={mark.slug} className={`${panel} flex min-h-14 min-w-0 items-center gap-2 p-3 text-sm text-accent`}><Mark icon={mark} /><span className="[overflow-wrap:anywhere]">{mark.slug === 'modelcontextprotocol' ? 'MCP' : mark.title}</span></div>)}</div>
      </Section>
      <Section index={3}>
        <div className={`${panel} mb-6 p-5`}><h3 className="mb-2 text-xl font-bold">Layered AI blueprint</h3><p className="mb-4 text-sm text-sub">Three labeled layers with an AI cube on each, a continuous grid, and corner brackets.</p><BlueprintArtwork /></div>
        <h3 className="mb-3 text-xl font-bold">Process circuit</h3><p className="mb-4 text-sm text-sub">Equal-height boxes share the blueprint’s soft blue shadow; the two design branches rejoin at Claude Code.</p><ProcessCircuit />
      </Section>
      <Section index={4}>
        <p className="mb-4 text-[17px] leading-relaxed text-sub">Resize this reference to see the components adapt. The circuit reads top to bottom in portrait and left to right on wide landscape screens.</p><dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[['Mobile',390,844], ['Tablet portrait',834,1194], ['Tablet landscape',1194,834], ['Desktop',1440,990]].map(([name,w,h]) => <div className={`${panel} p-4`} key={name}><dt className="text-sm font-bold">{name}</dt><dd className="mt-1 font-mono text-sm text-accent">{w} × {h} px</dd></div>)}</dl>
      </Section>
    </main>
  </>
}
