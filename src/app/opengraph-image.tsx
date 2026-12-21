import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const alt =
  "Contourna: Turn procedures into daily checks. AI manuals, mobile forms, and operations analytics.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COLORS = {
  yellow: "#FDB913",
  brown: "#37300E",
  white: "#FFFFFF",
};

function toArrayBuffer(buffer: Buffer): ArrayBuffer {
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength,
  ) as ArrayBuffer;
}

function BrandMark({ height = 34 }: { height?: number }) {
  const width = Math.round((45.2 / 36.15) * height);
  return (
    <svg width={width} height={height} viewBox="0 0 45.2 36.15" fill="none">
      <path
        fill={COLORS.brown}
        d="M36.15,18.08A18.08,18.08,0,1,0,18.08,36.15h9v-9h-9a9,9,0,1,1,9-9Z"
      />
      <rect fill={COLORS.brown} x="36.17" y="27.11" width="9.03" height="9.04" />
    </svg>
  );
}

export default async function Image() {
  const [medium, semiBold, bold, artworkPng] = await Promise.all([
    readFile(new URL("./og-fonts/DMSans-Medium.ttf", import.meta.url)),
    readFile(new URL("./og-fonts/DMSans-SemiBold.ttf", import.meta.url)),
    readFile(new URL("./og-fonts/DMSans-Bold.ttf", import.meta.url)),
    readFile(new URL("./og-assets/manual-artwork.png", import.meta.url)),
  ]);

  // Pre-rendered 2x PNG using DM Sans so Linux/Vercel builds never rely on
  // host fontconfig to draw SVG <text> labels.
  const artworkDataUri = `data:image/png;base64,${artworkPng.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: COLORS.yellow,
          color: COLORS.brown,
          fontFamily: '"DM Sans"',
          padding: "44px 60px 40px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <BrandMark height={34} />
            <span
              style={{
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: COLORS.brown,
              }}
            >
              Contourna
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: COLORS.brown,
            }}
          >
            contourna.com
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "space-between",
            gap: 28,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "54%",
              gap: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 68,
                fontWeight: 700,
                lineHeight: 0.98,
                letterSpacing: "-0.03em",
                color: COLORS.brown,
              }}
            >
              <span>Turn procedures</span>
              <span>into daily checks.</span>
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 22,
                fontWeight: 500,
                lineHeight: 1.4,
                color: COLORS.brown,
              }}
            >
              Schedule checks for each shift. Your team logs results on their
              phones, and you catch overdue checks and unusual readings.
            </div>
            <div style={{ display: "flex", marginTop: 6 }}>
              <div
                style={{
                  display: "flex",
                  padding: "13px 22px",
                  borderRadius: 10,
                  backgroundColor: COLORS.brown,
                  color: COLORS.white,
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                Manuals · Mobile forms · Analytics
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              width: "46%",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={artworkDataUri}
              alt=""
              width={470}
              height={456}
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "DM Sans",
          data: toArrayBuffer(medium),
          weight: 500,
          style: "normal",
        },
        {
          name: "DM Sans",
          data: toArrayBuffer(semiBold),
          weight: 600,
          style: "normal",
        },
        {
          name: "DM Sans",
          data: toArrayBuffer(bold),
          weight: 700,
          style: "normal",
        },
      ],
    },
  );
}
