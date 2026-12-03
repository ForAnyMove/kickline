import { Link } from 'react-router-dom'

interface PlaceholderPageProps {
  title: string
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12">
      <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-8 text-center shadow-2xs">
        <h1 className="text-2xl font-bold text-[#0F172A]">{title}</h1>
        <p className="mt-2 text-sm text-[#64748B]">
          Section template is ready. Implementation will follow the next Figma
          screen.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-[8px] bg-[#223276] px-5 text-sm font-semibold text-white transition hover:bg-[#182256]"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}
