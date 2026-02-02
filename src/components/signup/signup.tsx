import * as React from "react"
import { Card, CardHeader, CardContent, CardFooter } from "../card/card"

import { Button } from "../button/button"
import { ToggleSwitch } from "../toggleSwitch/toggleSwitch"
import { Input } from "../inputLabel"

export default function Signup() {
  const [agree, setAgree] = React.useState(false)

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader>
          Create an account
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Name */}
          <div className="space-y-1">
            {/* <Label htmlFor="name">Name</Label> */}
            <Input id="name" placeholder="John Doe" />
          </div>

          {/* Email */}
          <div className="space-y-1">
            {/* <Label htmlFor="email">Email</Label> */}
            <Input id="email" type="email" placeholder="you@example.com" />
          </div>

          {/* Password */}
          <div className="space-y-1">
            {/* <Label htmlFor="password">Password</Label> */}
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
            />
          </div>

          {/* Terms */}
          <div className="flex items-center gap-3 pt-2">
            <ToggleSwitch
              checked={agree}
              onCheckedChange={setAgree}
            />
            <span className="text-sm text-muted-foreground">
              I agree to the terms & conditions
            </span>
          </div>
        </CardContent>

        <CardFooter>
          <Button className="w-full" variant={"warning"} disabled={!agree}>
            Sign up
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
