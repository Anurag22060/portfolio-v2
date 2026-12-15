/** Angled strip between bands. Purely decorative. */
export function Tape({ words }: { words: string[] }) {
  const row = [...words, ...words]
  return (
    <div aria-hidden="true" className="relative z-10 -my-6 -rotate-1 overflow-hidden border-y-2 border-ink bg-butter py-3 text-ink">
      <div className="animate-marquee flex w-max gap-8 font-serif text-2xl font-semibold whitespace-nowrap">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-8">{w}<span className="text-tomato">●</span></span>
        ))}
      </div>
    </div>
  )
}
