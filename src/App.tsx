import { useState } from "react"
import Nav from "./components/Nav"

import { Button } from "./components/button"


import { Input } from "./components/inputLabel"
import { ToggleSwitch } from "./components/toggleSwitch"
import { ScrollArea } from "./components/scrollArea"
import { Signup } from "./components/signup"
import { Card } from "./components/card"
import { CardContent, CardDescription, CardFooter, CardHeader } from "./components/card/card"

const App = () => {
  const [enabled, setEnabled] = useState(false)

  return (
    <>
      <Nav />

      <main className="max-w-5xl mx-auto px-6 py-10 space-y-12">

        {/* BUTTON */}
        <section className="space-y-4">
          <h1 className="text-3xl font-bold">Button</h1>
          <p className="text-muted-foreground">
            Button variants preview
          </p>

          <Card>
            <CardContent className="flex flex-wrap gap-4">
              <Button variant="default">Default</Button>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="warning">Warning</Button>
              <Button variant="destructive">Destructive</Button>
            </CardContent>
          </Card>
        </section>

        {/* CARD */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Card</h2>

          <Card>
            <CardHeader className="flex items-center justify-between">
              <h3 className="text-lg font-medium">This is my header</h3>
              <ToggleSwitch
                checked={enabled}
                onCheckedChange={setEnabled}
              />
            </CardHeader>

            <CardDescription className="px-6">
              Let’s make it easy
            </CardDescription>

            <CardContent className="space-y-1">
            <p>• Fast and lightweight</p>
            <p>• Fully customizable</p>
            <p>• Built with Tailwind CSS</p>
            <p>• Copy-paste friendly</p>
            </CardContent>

            <CardFooter>
              <Button>Purchase the card</Button>
            </CardFooter>
          </Card>
        </section>

        {/* INPUT */}
        <section className="space-y-4 max-w-sm">
          <h2 className="text-2xl font-semibold">Input</h2>
          <Input placeholder="Email" />
        </section>

        {/* SIGNUP */}
        <section>
          <Signup />
        </section>

        {/* TOGGLE DEMO */}
        <div className="flex items-center justify-center">
          <div className="h-20 w-20 flex items-center justify-center border-2 rounded-2xl shadow-shadow">
            <ToggleSwitch
              checked={enabled}
              onCheckedChange={setEnabled}
            />
          </div>
        </div>

        {/* SCROLL AREA */}
        <section className="space-y-4 max-w-7xl ">
          <h2 className="text-2xl font-semibold">Scroll Area</h2>

          <Card className="">
            <CardContent>
              <ScrollArea maxHeight="h-40" className="pr-3">
                <div className="space-y-3">
  <div>
    <h4 className="text-sm font-medium">Button</h4>
    <p className="text-xs text-muted-foreground">
      Multiple variants, sizes, and states.
    </p>
  </div>

  <div>
    <h4 className="text-sm font-medium">Card</h4>
    <p className="text-xs text-muted-foreground">
      Flexible layout container with slots.
    </p>
  </div>

  <div>
    <h4 className="text-sm font-medium">Input</h4>
    <p className="text-xs text-muted-foreground">
      Styled inputs with focus and disabled states.
    </p>
  </div>

  <div>
    <h4 className="text-sm font-medium">Toggle Switch</h4>
    <p className="text-xs text-muted-foreground">
      Controlled toggle for boolean state.
    </p>
  </div>

  <div>
    <h4 className="text-sm font-medium">Scroll Area</h4>
    <p className="text-xs text-muted-foreground">
      Custom scrollbar with smooth scrolling.
    </p>
  </div>

  <div>
    <h4 className="text-sm font-medium">Signup</h4>
    <p className="text-xs text-muted-foreground">
      Ready-to-use signup UI flow.
    </p>
  </div>

  <div>
    <h4 className="text-sm font-medium">Navigation</h4>
    <p className="text-xs text-muted-foreground">
      Top and side navigation patterns.
    </p>
  </div>
</div>

              </ScrollArea>
            </CardContent>
          </Card>
        </section>

      </main>
    </>
  )
}

export default App
