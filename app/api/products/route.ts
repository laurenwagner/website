import { NextRequest, NextResponse } from "next/server"
import { getProducts, getFilterOptions } from "@/lib/airtable"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams

  const filters = {
    category: searchParams.get("category") || undefined,
    season: searchParams.get("season") || undefined,
    styleTag: searchParams.get("styleTag") || undefined,
    collection: searchParams.get("collection") || undefined,
    featured: searchParams.get("featured") === "true" || undefined,
  }

  try {
    const [products, filterOptions] = await Promise.all([
      getProducts(filters),
      getFilterOptions(),
    ])

    return NextResponse.json({ products, filterOptions })
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    )
  }
}
