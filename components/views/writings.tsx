import { writings } from "@/lib/data"

export default function WritingsView() {
  return (
    <section className="flex min-h-full items-center justify-center px-6 py-6 sm:pb-24 sm:pt-28">
      <div className="w-full max-w-xl">
        <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">writings</h2>

        {writings.length === 0 ? (
          <p className="mt-6 text-[15px] text-muted-foreground">Nothing here yet — thoughts brewing.</p>
        ) : (
          <ul className="mt-6 divide-y divide-border/60">
            {writings.map((post) => (
              <li key={post.title} className="py-4 first:pt-0">
                <div className="flex items-baseline justify-between gap-4">
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] font-medium underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent md:text-base"
                  >
                    {post.title}
                  </a>
                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground">{post.date}</span>
                </div>
                {post.about && <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{post.about}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
