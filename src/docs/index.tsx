import { Link } from "react-router-dom"
import { Card, CardContent } from "../components/card/card"

const components = [
  { name: "Button", path: "/button" },
  { name: "Card", path: "/card" },
  { name: "Input", path: "/input" },
  { name: "Toggle", path: "/toggle" },
  { name: "Scroll Area", path: "/scroll-area" },
]

export default function DocsIndex() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10 space-y-6">
      <h1 className="text-3xl font-bold">Components</h1>
      <p className="text-muted-foreground">
        Reusable UI components built with Nexa UI.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {components.map((component) => (
          <Link key={component.name} to={component.path}>
            <Card className="hover:shadow-md transition">
              <CardContent className="p-6 text-lg font-medium">
                {component.name}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
