import { readFile } from "fs/promises"
import { join } from "path"
import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default async function AppleIcon() {
  const photo = await readFile(join(process.cwd(), "public", "profile_picture.jpeg"))
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`

  return new ImageResponse(
    (
      <img
        src={photoSrc}
        width={180}
        height={180}
        style={{
          borderRadius: "50%",
          objectFit: "cover",
        }}
      />
    ),
    size
  )
}
