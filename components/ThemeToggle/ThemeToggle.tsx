import { Moon } from "lucide-react";
import styles from "./ThemeToggle.module.css";

// Задача 3. Клієнтський компонент: useTheme<Theme>() з @wrksz/themes/client.
// Темна тема — іконка Sun і aria-label «Увімкнути світлу тему»,
// світла — Moon і «Увімкнути темну тему». Іконку рендерте, лише коли resolvedTheme визначено.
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
