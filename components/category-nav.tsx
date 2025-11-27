"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", label: "All", href: "/" },
  { id: "fashion", label: "Fashion", href: "/category/fashion" },
  { id: "shoes", label: "Shoes", href: "/category/shoes" },
  { id: "beauty", label: "Beauty", href: "/category/beauty" },
  { id: "hair", label: "Hair", href: "/category/hair" },
  { id: "home", label: "Home", href: "/category/home" },
  { id: "kitchen", label: "Kitchen", href: "/category/kitchen" },
  { id: "wellness", label: "Wellness", href: "/category/wellness" },
]

export function CategoryNav() {
  const pathname = usePathname()

  // Determine active category from pathname
  const getActiveCategory = () => {
    if (pathname === "/") return "all"
    const match = pathname.match(/\/category\/(.+)/)
    return match ? match[1] : "all"
  }

  const activeCategory = getActiveCategory()

  return (
    <section id="shop" className="py-12 border-y border-border sticky top-[73px] bg-background z-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2 -mb-2">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className={cn(
                "px-5 py-2 text-sm tracking-[0.15em] uppercase whitespace-nowrap transition-all",
                activeCategory === category.id
                  ? "bg-foreground text-background"
                  : "bg-secondary text-foreground hover:bg-muted",
              )}
            >
              {category.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
