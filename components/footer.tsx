export default function Footer() {
  return (
    <footer className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="font-mono text-accent text-center">
          <div className="hidden sm:block">
            <pre className="text-sm inline-block">
              {`╔═════════════════════════════════════════════════╗
║  "Any sufficiently advanced technology is       ║
║   indistinguishable from magic."                ║
║   ~ Arthur C. Clarke                            ║
╚═════════════════════════════════════════════════╝`}
            </pre>
          </div>
          <div className="sm:hidden">
            <pre className="text-xs inline-block">
              {`╔════════════════════════════╗
║    "Any sufficiently       ║
║     advanced technology    ║
║     is indistinguishable   ║
║     from magic."           ║
║     ~ Arthur C. Clarke     ║
╚════════════════════════════╝`}
            </pre>
          </div>
          <p className="text-muted-foreground text-xs mt-4">
            © {new Date().getFullYear()} Vid Kersic. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs mt-1">
            built with &lt;3
          </p>
        </div>
      </div>
    </footer>
  )
}
