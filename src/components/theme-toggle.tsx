import { Moon, Sun } from "lucide-react";
import { useTheme } from "fumadocs-ui/provider/base";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function handleClick() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <button
      type="button"
      aria-label="Changer de thème"
      onClick={handleClick}
      className="text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-foreground inline-flex size-8 items-center justify-center transition-colors [&_svg]:size-4"
    >
      <Sun className="dark:hidden" />
      <Moon className="hidden dark:block" />
    </button>
  );
}
