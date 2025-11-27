import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { CategoryNav } from "@/components/category-nav"
import { ProductGrid } from "@/components/product-grid"
import { Collections } from "@/components/collections"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <CategoryNav />
      <ProductGrid />
      <Collections />
      <Footer />
    </main>
  )
}
