import { Moon, Sun } from "lucide-react";
import { Button } from "./button";
import { useTheme } from "../providers/theme-provider";

export default function Nav() {
  const { setTheme, theme } = useTheme();

  return (
    <nav className="px-12 py-10 flex items-center justify-between">
      <h1 className="font-bold text-2xl">NEXA-UI</h1>

      <Button
        shape="icon"
        className="relative"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      >
        {/* Sun */}
        <Sun className="h-5 w-5 absolute transition-all scale-100 rotate-0 dark:scale-0 dark:-rotate-90" />

        {/* Moon */}
        <Moon className="h-5 w-5 absolute transition-all scale-0 rotate-90 dark:scale-100 dark:rotate-0" />
      </Button>
      
    </nav>
  );
}

