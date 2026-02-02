import { ScrollArea } from "../components/scrollArea/scroll-area"

export default function ScrollAreaDocs() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-10">

      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Scroll Area</h1>
        <p className="text-muted-foreground">
          A container with custom vertical scrolling.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Preview</h2>

        <ScrollArea maxHeight="h-40">
          <div className="space-y-2 p-4">
            {Array.from({ length: 20 }).map((_, i) => (
              <p key={i}>Scrollable content line {i + 1}</p>
            ))}
          </div>
        </ScrollArea>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Usage</h2>

        <pre className="rounded-lg bg-zinc-950 text-zinc-50 p-4 text-sm">
{`<ScrollArea maxHeight="h-64">
  Content
</ScrollArea>`}
        </pre>
      </section>

    </div>
  )
}
