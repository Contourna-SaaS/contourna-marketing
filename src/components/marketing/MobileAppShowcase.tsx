import Image from "next/image";

export const APP_STORE_URL = "https://apps.apple.com/app/contourna/id6809119330";
export const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.contourna.mobile";

function AppleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1 2.97 1.08.08 2.16-.54 2.82-1.34" />
    </svg>
  );
}

function GooglePlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="M3.61 1.814L13.793 12 3.61 22.186a1.48 1.48 0 0 1-.61-1.2V3.014c0-.49.24-.927.61-1.2zm11.244 11.245l2.893 2.893-11.224 6.45 8.331-9.343zm3.878-2.23l2.297 1.32c.78.448.78 1.254 0 1.702l-2.297 1.32-3.175-3.171 3.175-3.171zM6.523 1.598l11.224 6.45-2.893 2.893-8.331-9.343z" />
    </svg>
  );
}

export function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="store-badge"
        aria-label="Download on the App Store — Contourna"
      >
        <AppleIcon />
        <span className="flex flex-col leading-tight">
          <span className="text-[11px] font-medium tracking-wide opacity-85">Download on the</span>
          <span className="text-[16px] font-semibold tracking-tight">App Store</span>
        </span>
      </a>
      <a
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="store-badge"
        aria-label="Get it on Google Play — Contourna"
      >
        <GooglePlayIcon />
        <span className="flex flex-col leading-tight">
          <span className="text-[11px] font-medium tracking-wide opacity-85">Get it on</span>
          <span className="text-[16px] font-semibold tracking-tight">Google Play</span>
        </span>
      </a>
    </div>
  );
}

const APP_MOCKUPS = [
  {
    src: "/images/mobile/iphone-home.png",
    width: 660,
    height: 1434,
    formFactor: "phone" as const,
    label: "Home",
    device: "iPhone",
    alt: "Contourna iPhone app Home screen showing quick actions for tasks, forms, manuals, and reporting alongside Quick access",
  },
  {
    src: "/images/mobile/iphone-cleo.png",
    width: 660,
    height: 1434,
    formFactor: "phone" as const,
    label: "Cleo AI",
    device: "iPhone",
    alt: "Contourna iPhone app showing Cleo answering a question with steps from the approved café closing and cleaning procedure",
  },
  {
    src: "/images/mobile/ipad-procedures.png",
    width: 1024,
    height: 1366,
    formFactor: "tablet" as const,
    label: "Manuals & procedures",
    device: "iPad",
    alt: "Contourna iPad app showing the operations manual document list side by side with the café closing and cleaning procedure",
  },
  {
    src: "/images/mobile/ipad-daily-checks.png",
    width: 1024,
    height: 1366,
    formFactor: "tablet" as const,
    label: "Daily checks",
    device: "iPad",
    alt: "Contourna iPad app showing a two-column daily cleaning checklist beside the live Your answers summary and Last time card",
  },
] as const;

export function MobileAppGallery() {
  return (
    <div className="wrap border-t border-c-brown/25 pb-16 pt-12 sm:pb-20 sm:pt-16">
      <div className="mb-8 sm:mb-10">
        <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Built for phones and tablets.
        </h3>
        <p className="mt-2 max-w-[54ch] text-base leading-relaxed sm:text-lg">
          Quick actions on a phone in the aisle, or side-by-side procedures and two-column checklists on an iPad or Android tablet at the bench.
        </p>
      </div>

      <div className="grid grid-cols-2 items-start gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.595fr)_minmax(0,1.595fr)] lg:gap-x-7">
        {APP_MOCKUPS.map((item) => (
          <figure
            key={item.src}
            className={item.formFactor === "tablet" ? "col-span-2 flex flex-col sm:col-span-1" : "flex flex-col"}
          >
            <div
              className={
                item.formFactor === "phone"
                  ? "device-frame device-frame-phone"
                  : "device-frame device-frame-tablet"
              }
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                quality={82}
                sizes={
                  item.formFactor === "phone"
                    ? "(min-width: 1024px) 18vw, 44vw"
                    : "(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 92vw"
                }
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-3.5 flex items-baseline justify-between gap-2 text-sm font-semibold text-c-brown">
              <span>{item.label}</span>
              <span className="font-medium opacity-85">{item.device}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
