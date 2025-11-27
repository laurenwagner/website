import { Instagram, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer id="about" className="py-20 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* About */}
          <div>
            <h2 className="font-serif text-3xl mb-6">About The Edit</h2>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              I'm a firm believer that life's too short for mediocre products. This is my personal curation of things I
              genuinely use and love — no sponsored posts, no affiliate fluff. Just the honest edit.
            </p>
          </div>

          {/* Newsletter */}
          <div className="md:text-right">
            <h3 className="font-serif text-xl mb-4">Stay in the loop</h3>
            <p className="text-muted-foreground mb-6">New finds, style tips & the occasional life update.</p>
            <a
              href="https://substack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-foreground text-background px-8 py-3 text-sm tracking-[0.15em] uppercase hover:bg-accent transition-colors"
            >
              Subscribe on Substack
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border gap-6">
          <h2 className="font-serif text-2xl tracking-[0.2em]">THE EDIT</h2>

          <div className="flex items-center gap-6">
            <a href="#" aria-label="Instagram" className="hover:text-accent transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="mailto:hello@theedit.com" aria-label="Email" className="hover:text-accent transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} The Edit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
