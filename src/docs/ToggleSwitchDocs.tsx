import { useState } from "react"
import { ToggleSwitch } from "../components/toggleSwitch/toggleSwitch"

export default function ToggleSwitchDocs() {
  const [enabled, setEnabled] = useState(false)

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-10">

      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Toggle Switch</h1>
        <p className="text-muted-foreground">
          A controlled toggle switch component.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Preview</h2>

        <ToggleSwitch
          checked={enabled}
          onCheckedChange={setEnabled}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Usage</h2>

        <pre className="rounded-lg bg-zinc-950 text-zinc-50 p-4 text-sm">
{`const [checked, setChecked] = useState(false)

<ToggleSwitch
  checked={checked}
  onCheckedChange={setChecked}
/>`}
        </pre>
      </section>

    </div>
  )
}
