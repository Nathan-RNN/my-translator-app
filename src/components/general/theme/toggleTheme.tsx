"use client";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ToggleTheme() {
  const { theme, setTheme } = useTheme();

  const handleToggle = (): void => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <Button size="icon" variant="ghost" onClick={handleToggle}>
      {theme === "dark" ? (
        <Sun className="w-7 h-7" />
      ) : (
        <Moon className="w-7 h-7" />
      )}
    </Button>
  );
}
