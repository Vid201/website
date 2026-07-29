import { readFile } from "fs/promises"
import { join } from "path"
import { ImageResponse } from "next/og"

export const alt = "Vid Kersic — CEO & Founder at Lutra Labs, PhD Candidate"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public", "profile_picture.jpeg"))
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: 80,
          background: "#171512",
          color: "#ede8df",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <img
          src={photoSrc}
          width={190}
          height={190}
          style={{ borderRadius: "50%", objectFit: "cover", border: "4px solid #e8a94e" }}
        />
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 56 }}>
          <div style={{ display: "flex", width: 72, height: 6, background: "#e8a94e", borderRadius: 3, marginBottom: 32 }} />
          <div style={{ display: "flex", fontSize: 72, fontWeight: 700, letterSpacing: "-0.02em" }}>Vid Kersic</div>
          <div style={{ display: "flex", fontSize: 29, color: "#e8a94e", marginTop: 20 }}>
            CEO & Founder at Lutra Labs · PhD Candidate
          </div>
          <div style={{ display: "flex", fontSize: 23, color: "#a39c8e", marginTop: 26 }}>
            Verifiable AI · Decentralized systems · Digital identity
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 44,
            left: 80,
            display: "flex",
            fontSize: 20,
            color: "#6f6a5e",
          }}
        >
          kersic.xyz
        </div>
      </div>
    ),
    size
  )
}
