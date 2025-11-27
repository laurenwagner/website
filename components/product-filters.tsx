"use client"

import { ChevronDown, SlidersHorizontal } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface FilterOption {
  id: string
  label: string
}

interface ProductFiltersProps {
  subcategories: FilterOption[]
  activeSubcategory: string
  setActiveSubcategory: (id: string) => void
  priceRanges: FilterOption[]
  activePriceRange: string
  setActivePriceRange: (id: string) => void
  sortBy: string
  setSortBy: (id: string) => void
  resultCount: number
}

export function ProductFilters({
  subcategories,
  activeSubcategory,
  setActiveSubcategory,
  priceRanges,
  activePriceRange,
  setActivePriceRange,
  sortBy,
  setSortBy,
  resultCount,
}: ProductFiltersProps) {
  const [showFilters, setShowFilters] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const sortOptions = [
    { id: "featured", label: "Featured" },
    { id: "price-low", label: "Price: Low to High" },
    { id: "price-high", label: "Price: High to Low" },
    { id: "name", label: "Name" },
  ]

  return (
    <div className="mb-10">
      {/* Filter Header */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-muted-foreground">
          {resultCount} {resultCount === 1 ? "item" : "items"}
        </p>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-sm tracking-[0.1em] uppercase hover:text-accent transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" />
          {showFilters ? "Hide Filters" : "Show Filters"}
        </button>
      </div>

      {/* Filter Controls */}
      {showFilters && (
        <div className="flex flex-wrap gap-4 pb-6 border-b border-border">
          {/* Category Dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpenDropdown(openDropdown === "category" ? null : "category")}
              className="flex items-center gap-2 px-4 py-2 bg-secondary text-sm tracking-[0.1em] uppercase"
            >
              {subcategories.find((s) => s.id === activeSubcategory)?.label}
              <ChevronDown
                className={cn("w-4 h-4 transition-transform", openDropdown === "category" && "rotate-180")}
              />
            </button>
            {openDropdown === "category" && (
              <div className="absolute top-full left-0 mt-1 bg-card border border-border shadow-lg z-50 min-w-[200px]">
                {subcategories.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => {
                      setActiveSubcategory(sub.id)
                      setOpenDropdown(null)
                    }}
                    className={cn(
                      "block w-full text-left px-4 py-2 text-sm hover:bg-secondary transition-colors",
                      activeSubcategory === sub.id && "bg-secondary font-medium",
                    )}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Price Dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpenDropdown(openDropdown === "price" ? null : "price")}
              className="flex items-center gap-2 px-4 py-2 bg-secondary text-sm tracking-[0.1em] uppercase"
            >
              {priceRanges.find((p) => p.id === activePriceRange)?.label}
              <ChevronDown className={cn("w-4 h-4 transition-transform", openDropdown === "price" && "rotate-180")} />
            </button>
            {openDropdown === "price" && (
              <div className="absolute top-full left-0 mt-1 bg-card border border-border shadow-lg z-50 min-w-[160px]">
                {priceRanges.map((range) => (
                  <button
                    key={range.id}
                    onClick={() => {
                      setActivePriceRange(range.id)
                      setOpenDropdown(null)
                    }}
                    className={cn(
                      "block w-full text-left px-4 py-2 text-sm hover:bg-secondary transition-colors",
                      activePriceRange === range.id && "bg-secondary font-medium",
                    )}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="relative ml-auto">
            <button
              onClick={() => setOpenDropdown(openDropdown === "sort" ? null : "sort")}
              className="flex items-center gap-2 px-4 py-2 bg-secondary text-sm tracking-[0.1em] uppercase"
            >
              Sort: {sortOptions.find((s) => s.id === sortBy)?.label}
              <ChevronDown className={cn("w-4 h-4 transition-transform", openDropdown === "sort" && "rotate-180")} />
            </button>
            {openDropdown === "sort" && (
              <div className="absolute top-full right-0 mt-1 bg-card border border-border shadow-lg z-50 min-w-[180px]">
                {sortOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      setSortBy(option.id)
                      setOpenDropdown(null)
                    }}
                    className={cn(
                      "block w-full text-left px-4 py-2 text-sm hover:bg-secondary transition-colors",
                      sortBy === option.id && "bg-secondary font-medium",
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
