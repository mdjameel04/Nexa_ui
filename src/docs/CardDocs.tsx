import {
  Card,
  CardHeader,
  CardContent,
  CardDescription,
  CardFooter,
} from "../components/card/card"

export default function CardDocs() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-10">

      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Card</h1>
        <p className="text-muted-foreground">
          A flexible container component for grouping content.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Preview</h2>

        <Card>
          <CardHeader>Card Title</CardHeader>
          <CardDescription>
            This is a card description.
          </CardDescription>
          <CardContent>
            Card content goes here.
          </CardContent>
          <CardFooter>
            Card footer
          </CardFooter>
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Usage</h2>

        <pre className="rounded-lg bg-zinc-950 text-zinc-50 p-4 text-sm">
{`<Card>
  <CardHeader>Title</CardHeader>
  <CardContent>Content</CardContent>
</Card>`}
        </pre>
      </section>

    </div>
  )
}
