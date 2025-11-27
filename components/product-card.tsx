"use client"

import Image from "next/image"
import { ExternalLink } from "lucide-react"
import { useState } from "react"

interface Product {
  id: string
  name: string
  brand: string
  price: number
  category: string
  productUrl: string
  retailer: string
  image: string | null
  featured?: boolean
}

export function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false)

  const CardWrapper = product.productUrl ? "a" : "div"
  const cardProps = product.productUrl
    ? {
        href: product.productUrl,
        target: "_blank",
        rel: "noopener noreferrer",
      }
    : {}

  return (
    <CardWrapper
      {...cardProps}
      className="group cursor-pointer block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <article>
        <div className="relative aspect-[4/5] overflow-hidden bg-secondary mb-4">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.featured && (
            <span className="absolute top-3 left-3 bg-foreground text-background px-3 py-1 text-xs tracking-[0.15em] uppercase">
              Featured
            </span>
          )}
          <div
            className={`absolute inset-0 bg-foreground/10 flex items-center justify-center transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="bg-background text-foreground px-6 py-3 text-sm tracking-[0.15em] uppercase flex items-center gap-2">
              Shop Now
              <ExternalLink className="w-4 h-4" />
            </span>
          </div>
        </div>
        <div>
          <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground mb-1">
            {product.brand}
          </p>
          <h3 className="font-serif text-lg mb-1 group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <p className="text-sm">${product.price}</p>
            {product.retailer && (
              <p className="text-xs text-muted-foreground">via {product.retailer}</p>
            )}
          </div>
        </div>
      </article>
    </CardWrapper>
  )
}
