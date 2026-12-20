import styles from "./page.module.css";

// Задача 5. Приватна сторінка «Мої мітапи»: <Suspense> з MessagePanel «Завантажуємо…»,
// усередині — компонент з getMyMeetups(): «Створено мітапів: N» і MeetupList,
// а порожній список — MessagePanel (тексти в ТЗ) з посиланням «Створити мітап».
export default function MyMeetupsPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Мої мітапи</h1>
    </div>
  );
}
