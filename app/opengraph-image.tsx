import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Numera — Your entire business. In sync.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social sharing image, generated at build time from the official wordmark. */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/numera-wordmark.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f8f6f1",
          padding: "72px 80px",
          position: "relative",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={300} height={110} alt="" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 360, height: 3, background: "#c9ad86" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 76, color: "#1d1d1b", letterSpacing: -2.5, lineHeight: 1.04, display: "flex" }}>
            Your entire business. In sync.
          </div>
          <div style={{ fontSize: 30, color: "#5c574f", display: "flex" }}>
            Inventory, sales, deliveries and money in one connected platform.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
