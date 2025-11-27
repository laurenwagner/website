"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Search } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Mobile menu button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 -ml-2" aria-label="Toggle menu">
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Logo */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2 md:relative md:left-0 md:translate-x-0">
            <h1 className="font-serif text-2xl tracking-[0.2em] font-medium">THE EDIT</h1>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#shop" className="text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors">
              Shop
            </Link>
            <Link
              href="#collections"
              className="text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors"
            >
              Collections
            </Link>
            <Link href="#about" className="text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors">
              About
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <button className="p-2" aria-label="Search">
              <Search className="w-5 h-5" />
            </button>
            <Link
              href="https://substack.com"
              target="_blank"
              className="hidden sm:block text-sm tracking-[0.15em] uppercase border border-foreground px-4 py-2 hover:bg-foreground hover:text-background transition-all"
            >
              Substack
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden py-6 border-t border-border mt-4 flex flex-col gap-4">
            <Link href="#shop" className="text-sm tracking-[0.15em] uppercase" onClick={() => setIsMenuOpen(false)}>
              Shop
            </Link>
            <Link
              href="#collections"
              className="text-sm tracking-[0.15em] uppercase"
              onClick={() => setIsMenuOpen(false)}
            >
              Collections
            </Link>
            <Link href="#about" className="text-sm tracking-[0.15em] uppercase" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
            <Link href="https://substack.com" target="_blank" className="text-sm tracking-[0.15em] uppercase">
              Substack →
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
