import { Input } from "../components/inputLabel/inputLabel"

export default function InputLabelDocs() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-10">

      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Input</h1>
        <p className="text-muted-foreground">
          A styled input field with focus and disabled states.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Preview</h2>
        <Input placeholder="Enter your name" />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Usage</h2>

        <pre className="rounded-lg bg-zinc-950 text-zinc-50 p-4 text-sm">
{`<Input placeholder="Email address" />`}
        </pre>
      </section>

    </div>
  )
}
