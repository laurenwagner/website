"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { CategoryNav } from "@/components/category-nav"
import { ProductCard } from "@/components/product-card"
import { ProductFilters } from "@/components/product-filters"
import { Footer } from "@/components/footer"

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

export default function CategoryPage() {
  const params = useParams()
  const slug = params.slug as string
  const categoryName = slug.charAt(0).toUpperCase() + slug.slice(1)

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState("featured")

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true)
      const res = await fetch(`/api/products?category=${categoryName}`)
      const data = await res.json()
      setProducts(data.products || [])
      setLoading(false)
    }

    if (slug !== "all") {
      fetchProducts()
    } else {
      fetch("/api/products")
        .then((res) => res.json())
        .then((data) => {
          setProducts(data.products || [])
          setLoading(false)
        })
    }
  }, [slug, categoryName])

  // Sort products
  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price
    if (sortBy === "price-high") return b.price - a.price
    if (sortBy === "name") return a.name.localeCompare(b.name)
    return 0
  })

  return (
    <main className="min-h-screen">
      <Header />
      <CategoryNav />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header row matching homepage style */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                {sortedProducts.length} {sortedProducts.length === 1 ? "item" : "items"}
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-secondary text-sm tracking-[0.1em] uppercase border-0"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>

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
              <p className="text-muted-foreground">No products in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
