import Image from "next/image"
import { ArrowRight } from "lucide-react"

const collections = [
  {
    id: 1,
    title: "Quiet Luxury",
    description: "Understated elegance for everyday",
    image: "/minimalist-beige-fashion-flatlay-with-cashmere-and.jpg",
    itemCount: 24,
  },
  {
    id: 2,
    title: "Kitchen Must-Haves",
    description: "The tools that make cooking a joy",
    image: "/aesthetic-kitchen-counter-with-marble-and-copper-c.jpg",
    itemCount: 18,
  },
  {
    id: 3,
    title: "Self-Care Sunday",
    description: "My complete pamper routine",
    image: "/luxury-bathroom-with-candles-skincare-products-and.jpg",
    itemCount: 15,
  },
]

export function Collections() {
  return (
    <section id="collections" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-3">Curated For You</p>
            <h2 className="font-serif text-4xl md:text-5xl">Collections</h2>
          </div>
          <a
            href="#"
            className="hidden md:flex items-center gap-2 text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <article key={collection.id} className="group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden mb-4">
                <Image
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/30 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="font-serif text-3xl text-background text-center px-4">{collection.title}</h3>
                </div>
              </div>
              <p className="text-muted-foreground mb-1">{collection.description}</p>
              <p className="text-sm tracking-[0.1em] uppercase">{collection.itemCount} items</p>
            </article>
          ))}
        </div>

        <a
          href="#"
          className="md:hidden flex items-center justify-center gap-2 text-sm tracking-[0.15em] uppercase mt-8 hover:text-accent transition-colors"
        >
          View All Collections
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  )
}
