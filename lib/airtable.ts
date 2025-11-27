import Airtable from "airtable"

const base = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY,
}).base(process.env.AIRTABLE_BASE_ID!)

// Helper to get image from either Attachment or URL field
// Checks "Image File" (Attachment) first, falls back to "Image" (URL) field
function getImageFromRecord(record: Airtable.Record<Airtable.FieldSet>): string | null {
  // First, try the Attachment field "Image File"
  const attachment = record.get("Image File")
  if (Array.isArray(attachment) && attachment.length > 0) {
    return attachment[0]?.url || null
  }

  // Fall back to URL field "Image"
  const imageUrl = record.get("Image")
  if (typeof imageUrl === "string" && imageUrl.startsWith("http")) {
    return imageUrl
  }

  return null
}

export interface Product {
  id: string
  name: string
  image: string | null
  brand: string
  category: string
  price: number
  productUrl: string
  retailer: string
  seasons: string[]
  styleTags: string[]
  collections: string[]
  featured: boolean
  dateAdded: string
  status: string
}

export async function getProducts(filters?: {
  category?: string
  season?: string
  styleTag?: string
  collection?: string
  featured?: boolean
}): Promise<Product[]> {
  const filterFormulas: string[] = ['{Status} = "Published"']

  if (filters?.category) {
    filterFormulas.push(`{Category} = "${filters.category}"`)
  }
  if (filters?.season) {
    filterFormulas.push(`FIND("${filters.season}", ARRAYJOIN({Seasons})) > 0`)
  }
  if (filters?.styleTag) {
    filterFormulas.push(`FIND("${filters.styleTag}", ARRAYJOIN({Style Tags})) > 0`)
  }
  if (filters?.collection) {
    filterFormulas.push(`FIND("${filters.collection}", ARRAYJOIN({Collections})) > 0`)
  }
  if (filters?.featured) {
    filterFormulas.push(`{Featured} = TRUE()`)
  }

  const filterFormula =
    filterFormulas.length > 1 ? `AND(${filterFormulas.join(", ")})` : filterFormulas[0]

  const records = await base("Products")
    .select({
      filterByFormula: filterFormula,
      sort: [{ field: "Date Added", direction: "desc" }],
    })
    .all()

  return records.map((record) => ({
    id: record.id,
    name: (record.get("Name") as string) || "",
    image: getImageFromRecord(record),
    brand: (record.get("Brand") as string) || "",
    category: (record.get("Category") as string) || "",
    price: (record.get("Price") as number) || 0,
    productUrl: (record.get("Product URL") as string) || "",
    retailer: (record.get("Retailer") as string) || "",
    seasons: (record.get("Seasons") as string[]) || [],
    styleTags: (record.get("Style Tags") as string[]) || [],
    collections: (record.get("Collections") as string[]) || [],
    featured: (record.get("Featured") as boolean) || false,
    dateAdded: (record.get("Date Added") as string) || "",
    status: (record.get("Status") as string) || "",
  }))
}

export async function getFilterOptions(): Promise<{
  categories: string[]
  seasons: string[]
  styleTags: string[]
  collections: string[]
}> {
  const records = await base("Products")
    .select({ filterByFormula: '{Status} = "Published"' })
    .all()

  const categories = new Set<string>()
  const seasons = new Set<string>()
  const styleTags = new Set<string>()
  const collections = new Set<string>()

  records.forEach((record) => {
    const cat = record.get("Category") as string
    if (cat) categories.add(cat)

    ;(record.get("Seasons") as string[] | undefined)?.forEach((s) => seasons.add(s))
    ;(record.get("Style Tags") as string[] | undefined)?.forEach((s) => styleTags.add(s))
    ;(record.get("Collections") as string[] | undefined)?.forEach((s) => collections.add(s))
  })

  return {
    categories: Array.from(categories).sort(),
    seasons: Array.from(seasons),
    styleTags: Array.from(styleTags).sort(),
    collections: Array.from(collections).sort(),
  }
}
