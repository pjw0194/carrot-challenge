import styles from "./layout.module.css";

export default function PersonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section className={styles.wrap}>{children}</section>;
}
