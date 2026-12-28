import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/Page.module.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <article className={styles.page}>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.kind}>404</p>
      <section className={styles.section}>
        <p className={styles.body}>
          Nothing lives at this address. <Link href="/">Back to the home page</Link>.
        </p>
      </section>
    </article>
  );
}
