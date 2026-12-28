import Entry from "@/components/Entry";
import { education, experience, intro, links, skills, work } from "@/lib/site";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <section className={styles.intro}>
        <h1>{intro.name}</h1>
        <p className={styles.lead}>{intro.lead}</p>
        <dl className={styles.facts}>
          {intro.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.links}>
          <a href={links.resume}>Resume</a>
          <a href={`mailto:${links.email}`}>Email</a>
          <a href={links.github}>GitHub</a>
          <a href={links.linkedin}>LinkedIn</a>
          <a href={links.substack}>Substack</a>
          <a href={links.x}>X</a>
        </p>
      </section>

      <section id="experience" className={styles.section}>
        <h2>Experience</h2>
        <ul className={styles.list}>
          {experience.map((e) => (
            <Entry key={e.title} {...e} />
          ))}
        </ul>
      </section>

      <section id="projects" className={styles.section}>
        <h2>Projects</h2>
        {work.map((w) => (
          <div key={w.group} className={styles.group}>
            <p className={styles.groupName}>{w.group}</p>
            <ul className={styles.list}>
              {w.entries.map((e) => (
                <Entry key={e.title} {...e} />
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section id="skills" className={styles.section}>
        <h2>Skills</h2>
        <dl className={`${styles.facts} ${styles.skills}`}>
          {skills.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="education" className={styles.section}>
        <h2>Education</h2>
        <ul className={styles.list}>
          {education.map((e) => (
            <Entry key={e.title} {...e} />
          ))}
        </ul>
      </section>

      <footer className={styles.footer}>
        <a href={`mailto:${links.email}`}>{links.email}</a>
        <span>Tacoma, WA</span>
      </footer>
    </>
  );
}
