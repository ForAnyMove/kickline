import { Link } from 'react-router-dom'

interface PlaceholderPageProps {
  title: string
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12">
      <div className="rounded-[12px] border border-border-subtle bg-white p-8 text-center shadow-2xs">
        <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
        <p className="mt-2 text-sm text-text-muted">
          Section template is ready. Implementation will follow the next Figma
          screen.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-[8px] bg-navy-800 px-5 text-sm font-semibold text-white transition hover:bg-navy-950"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}
