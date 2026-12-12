const rawAppUrl = process.env.NEXT_PUBLIC_APP_URL || "https://app.contourna.com";

export const appUrl = rawAppUrl.replace(/\/$/, "");
export const loginUrl = `${appUrl}/login`;

export const primaryLinkClass =
  "inline-flex w-full min-h-14 items-center justify-center gap-4 rounded-[9px] bg-c-yellow px-7 py-3 font-semibold text-[1.08rem] text-c-brown transition-colors hover:bg-c-brown hover:text-white";
