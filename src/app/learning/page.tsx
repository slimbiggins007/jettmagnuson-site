import type { Metadata } from "next";
import Entry from "@/components/Entry";
import { learning, writing } from "@/lib/site";
import styles from "@/components/Page.module.css";

export const metadata: Metadata = { title: "Learning" };

export default function LearningPage() {
  return (
    <article className={styles.page}>
      <h1 className={styles.title}>Learning</h1>
      <p className={styles.summary}>What I&apos;m studying, and what I write down along the way.</p>

      <section className={styles.section}>
        <h2 className={styles.label}>Classes</h2>
        <ul className={styles.plain}>
          {learning.map(({ notes, ...course }) => (
            <Entry key={course.title} {...course} links={notes} />
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.label}>Writing</h2>
        <ul className={styles.linkList}>
          <li>
            <a href={writing.href}>{writing.title}</a>
          </li>
        </ul>
      </section>
    </article>
  );
}
