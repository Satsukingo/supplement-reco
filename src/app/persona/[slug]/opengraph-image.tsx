import { ImageResponse } from "next/og";
import { PERSONAS, getPersonaBySlug } from "@/data/personas";

export const alt = "サプリ・栄養素レコメンド";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return PERSONAS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: { slug: string } }) {
  const persona = getPersonaBySlug(params.slug);
  const heading = persona?.hero.heading.replace(/\n/g, " ") ?? "サプリ診断";
  const eyebrow = persona?.hero.eyebrow ?? "栄養素レコメンド";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
          display: "flex",
          flexDirection: "column",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "10px 20px",
            background: "#ffffff",
            border: "1px solid #cbd5e1",
            borderRadius: "999px",
            color: "#475569",
            fontSize: "24px",
            marginBottom: "40px",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "64px",
            fontWeight: 700,
            lineHeight: 1.25,
            color: "#0f172a",
            letterSpacing: "-0.02em",
          }}
        >
          {heading}
        </div>
        <div
          style={{
            marginTop: "auto",
            display: "flex",
            alignItems: "center",
            gap: "16px",
            color: "#64748b",
            fontSize: "28px",
          }}
        >
          <span
            style={{
              display: "flex",
              width: "12px",
              height: "12px",
              borderRadius: "999px",
              background: "#0f172a",
            }}
          />
          サプリ・栄養素レコメンド
        </div>
      </div>
    ),
    { ...size },
  );
}
