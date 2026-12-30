import Link from "next/link";
import styles from "./UserMenu.module.css";

export async function UserMenu() {
  return (
    <div className={styles.menu}>
      <Link className="button" href="/login">
        Увійти
      </Link>
      <Link className="button buttonPrimary" href="/register">
        Реєстрація
      </Link>
    </div>
  );
}
