import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6">Curated by someone who cares</p>
        <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] mb-8 text-balance">
          The things I actually use, wear & love
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12">
          A carefully curated edit of my absolute favorites — from the perfect white tee to kitchen essentials that
          spark joy. No fluff, just the good stuff.
        </p>
        <a
          href="#shop"
          className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase border-b border-foreground pb-1 hover:text-accent hover:border-accent transition-colors"
        >
          Explore the edit
          <ArrowDown className="w-4 h-4" />
        </a>
      </div>
    </section>
  )
}
