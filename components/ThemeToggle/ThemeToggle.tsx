import { Moon } from "lucide-react";
import styles from "./ThemeToggle.module.css";

export function ThemeToggle() {
  return (
    <button
      className={styles.toggle}
      type="button"
      aria-label="Увімкнути темну тему"
    >
      <Moon size={20} aria-hidden />
    </button>
  );
}
