import type { AppDownloadBanner } from '@/types/casino'

interface AppBannerProps {
  banner: AppDownloadBanner
}

export function AppBanner({ banner }: AppBannerProps) {
  return (
    <section aria-label="Mobile app download">
      <div className="relative flex min-h-[222px] items-center overflow-hidden rounded-[12px] bg-gradient-to-r from-app-start via-app-mid to-app-end px-6 py-8 sm:px-10">
        {/* Background Artwork */}
        <img
          src={banner.imageUrl}
          alt={banner.title}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
        />

        {/* Left Content */}
        <div className="relative z-10 max-w-[460px] space-y-3">
          <h2 className="text-[24px] sm:text-[28px] font-extrabold leading-tight text-white">
            {banner.title}
          </h2>
          <p className="text-sm leading-relaxed text-white/80">
            {banner.description}
          </p>
          <div className="pt-1">
            <a
              href={banner.downloadUrl}
              className="inline-flex h-10 items-center justify-center rounded-[8px] bg-brand-yellow px-4 text-xs sm:text-sm font-semibold text-text-primary transition hover:bg-brand-yellow-hover"
            >
              {banner.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
