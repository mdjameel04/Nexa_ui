import { Button } from "../components/button/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "../components/card/card"

export default function ButtonDocs() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-10">
      
      {/* Title */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Button</h1>
        <p className="text-muted-foreground">
          A reusable button component built with shadcn-style patterns.
        </p>
      </div>

      {/* Preview */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Preview</h2>

        <Card>
          <CardContent className="flex flex-wrap gap-4">
            <Button>Default</Button>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="warning">Warning</Button>
            <Button variant="destructive">Destructive</Button>
          </CardContent>
        </Card>
      </section>

      {/* Usage */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Usage</h2>

        <Card>
          <CardContent>
            <pre className="rounded-lg bg-zinc-950 text-zinc-50 p-4 text-sm overflow-x-auto">
{`import { Button } from "@/components/button"

<Button variant="primary">Click me</Button>`}
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Sizes */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Sizes</h2>

        <Card>
          <CardContent className="flex gap-4">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </CardContent>
        </Card>
      </section>

    </div>
  )
}
