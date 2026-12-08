"use client";

import { useEffect } from "react";

export default function ThemeInitializer() {
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("wat-quest-settings-v1") || "{}");
      const theme = typeof saved.theme === "string" ? saved.theme : "earth";
      document.documentElement.dataset.theme = theme;
    } catch {
      document.documentElement.dataset.theme = "earth";
    }
  }, []);
  return null;
}
