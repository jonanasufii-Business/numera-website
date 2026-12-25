import styles from "./pages.module.css";

export function Advantages({ items }: { items: Array<[string, string]> }) {
  return (
    <ul className={styles.advantages}>
      {items.map(([title, text]) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}
