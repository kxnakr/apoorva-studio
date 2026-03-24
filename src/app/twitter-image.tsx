import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Apoorva Kumari — Multidisciplinary Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logoData = await readFile(join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          gap: 28,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={88} height={88} alt="Apoorva Kumari logo" />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              fontSize: 60,
              fontWeight: 700,
              color: "#0d0d0d",
              letterSpacing: "-1.5px",
              fontFamily: "sans-serif",
            }}
          >
            Apoorva Kumari
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#888888",
              letterSpacing: "3px",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
            }}
          >
            Multidisciplinary Designer
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
