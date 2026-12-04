export function Footer() {
  return (
    <footer className="w-full bg-navy-950 py-10 text-text-subtle">
      <div className="mx-auto max-w-[1200px] space-y-4 px-4 text-[13px] leading-relaxed">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-text-muted text-xs font-bold text-white">
            18+
          </span>
          <p className="max-w-[820px]">
            Betting is for adults only. Gambling can be addictive: set deposit
            limits, never chase losses, and use self-exclusion if it stops being
            fun.
          </p>
        </div>
        <p>
          Licence: [add licence number and regulator]. © Kickline. Name, bonus
          terms, odds and payment partners are placeholders.
        </p>
      </div>
    </footer>
  )
}
