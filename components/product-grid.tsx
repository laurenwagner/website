"use client"

import { useState, useEffect } from "react"
import { ProductCard } from "./product-card"
import { ProductFilters } from "./product-filters"

interface Product {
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
}

interface FilterOptions {
  categories: string[]
  seasons: string[]
  styleTags: string[]
  collections: string[]
}

// Fallback products for when Airtable isn't configured yet
const fallbackProducts: Product[] = [
  {
    id: "1",
    name: "The Perfect White Tee",
    brand: "SKIMS",
    price: 58,
    category: "Fashion",
    productUrl: "",
    retailer: "",
    seasons: [],
    styleTags: [],
    collections: [],
    featured: true,
    image: "/minimalist-white-cotton-t-shirt-on-beige-backgroun.jpg",
  },
  {
    id: "2",
    name: "Chunky Leather Loafers",
    brand: "The Row",
    price: 1190,
    category: "Shoes",
    productUrl: "",
    retailer: "",
    seasons: [],
    styleTags: [],
    collections: [],
    featured: true,
    image: "/black-chunky-leather-loafers-on-cream-background.jpg",
  },
]

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([])
  const [filterOptions, setFilterOptions] = useState<FilterOptions | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Active filters
  const [activeCategory, setActiveCategory] = useState("all")
  const [activeSeason, setActiveSeason] = useState("all")
  const [activeStyleTag, setActiveStyleTag] = useState("all")
  const [activeCollection, setActiveCollection] = useState("all")
  const [sortBy, setSortBy] = useState("featured")

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true)
      setError(null)

      const params = new URLSearchParams()
      if (activeCategory !== "all") params.set("category", activeCategory)
      if (activeSeason !== "all") params.set("season", activeSeason)
      if (activeStyleTag !== "all") params.set("styleTag", activeStyleTag)
      if (activeCollection !== "all") params.set("collection", activeCollection)

      try {
        const res = await fetch(`/api/products?${params}`)
        const data = await res.json()

        if (data.error) {
          // Use fallback products if Airtable isn't configured
          setProducts(fallbackProducts)
          setFilterOptions({
            categories: ["Fashion", "Shoes"],
            seasons: [],
            styleTags: [],
            collections: [],
          })
          setError("Airtable not configured. Showing sample products.")
        } else {
          setProducts(data.products)
          setFilterOptions(data.filterOptions)
        }
      } catch (err) {
        // Use fallback products on error
        setProducts(fallbackProducts)
        setFilterOptions({
          categories: ["Fashion", "Shoes"],
          seasons: [],
          styleTags: [],
          collections: [],
        })
        setError("Could not connect to Airtable. Showing sample products.")
      }

      setLoading(false)
    }

    fetchProducts()
  }, [activeCategory, activeSeason, activeStyleTag, activeCollection])

  // Build subcategories from filter options for compatibility with ProductFilters
  const subcategories = [
    { id: "all", label: "All Categories" },
    ...(filterOptions?.categories.map((cat) => ({ id: cat, label: cat })) || []),
  ]

  const seasonOptions = [
    { id: "all", label: "All Seasons" },
    ...(filterOptions?.seasons.map((s) => ({ id: s, label: s })) || []),
  ]

  const styleTagOptions = [
    { id: "all", label: "All Styles" },
    ...(filterOptions?.styleTags.map((s) => ({ id: s, label: s })) || []),
  ]

  const collectionOptions = [
    { id: "all", label: "All Collections" },
    ...(filterOptions?.collections.map((c) => ({ id: c, label: c })) || []),
  ]

  // Sort products
  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price
    if (sortBy === "price-high") return b.price - a.price
    if (sortBy === "name") return a.name.localeCompare(b.name)
    return 0 // featured - keep original order
  })

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        {error && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-md text-amber-800 text-sm">
            {error}
          </div>
        )}

        <ProductFilters
          subcategories={subcategories}
          activeSubcategory={activeCategory}
          setActiveSubcategory={setActiveCategory}
          priceRanges={seasonOptions}
          activePriceRange={activeSeason}
          setActivePriceRange={setActiveSeason}
          sortBy={sortBy}
          setSortBy={setSortBy}
          resultCount={sortedProducts.length}
        />

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/5] bg-secondary mb-4 rounded" />
                <div className="h-3 bg-secondary rounded w-1/3 mb-2" />
                <div className="h-4 bg-secondary rounded w-2/3 mb-2" />
                <div className="h-3 bg-secondary rounded w-1/4" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {!loading && sortedProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No products match your filters.</p>
            <button
              onClick={() => {
                setActiveCategory("all")
                setActiveSeason("all")
                setActiveStyleTag("all")
                setActiveCollection("all")
              }}
              className="mt-4 text-sm tracking-[0.15em] uppercase border-b border-foreground pb-1 hover:text-accent hover:border-accent transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
