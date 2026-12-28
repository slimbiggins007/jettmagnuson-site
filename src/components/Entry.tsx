import Link from "next/link";
import type { Entry as EntryData } from "@/lib/site";
import styles from "./Entry.module.css";

type Props = Omit<EntryData, "text" | "tags"> & Partial<Pick<EntryData, "text" | "tags">>;

export default function Entry({ title, sub, date, text, tags, links }: Props) {
  return (
    <li className={styles.entry}>
      <div className={styles.head}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.date}>{date}</span>
      </div>
      {sub && <p className={styles.sub}>{sub}</p>}
      {text && <p className={styles.text}>{text}</p>}
      {tags && (
        <ul className={styles.tags} aria-label="Built with">
          {tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      {links && (
        <p className={styles.links}>
          {links.map((l) =>
            l.href.startsWith("/") ? (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ) : (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ),
          )}
        </p>
      )}
    </li>
  );
}
