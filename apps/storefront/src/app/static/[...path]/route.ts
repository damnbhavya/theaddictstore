import { NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.MEDUSA_BACKEND_URL || "http://localhost:9000"

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const params = await context.params
    const filePath = params.path?.join("/") || ""

    if (!filePath) {
      return new NextResponse("File path missing", { status: 400 })
    }

    const backendImageUrl = `${BACKEND_URL}/static/${filePath}`
    const response = await fetch(backendImageUrl)

    if (!response.ok) {
      return new NextResponse("Image not found", { status: response.status })
    }

    const contentType = response.headers.get("content-type") || "image/png"
    const buffer = await response.arrayBuffer()

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
        "Access-Control-Allow-Origin": "*",
      },
    })
  } catch (error) {
    console.error("Failed to proxy static image:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
