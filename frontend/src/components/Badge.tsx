/** Rotating circular text badge. Decorative. */
export function Badge({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
    <div className="relative grid size-32 place-items-center rounded-full border-2 border-ink bg-cream text-ink shadow-[4px_4px_0_0_var(--ink)]">
      <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 size-full">
        <defs><path id="circ" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
        <text fontSize="11.5" fontWeight="700" letterSpacing="2.6" fill="currentColor">
          <textPath href="#circ">{text}</textPath>
        </text>
      </svg>
      <span className="font-hand text-4xl">&lt;/&gt;</span>
    </div>
    </div>
  )
}
