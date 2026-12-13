import Link from "next/link";
import type { ToolDefinition } from "@/registry/tools";
import { toolsRegistry } from "@/registry/tools";
import type { ToolGuide as ToolGuideData } from "@/data/tool-guides";
import styles from "./ToolGuide.module.scss";

interface RelatedTool {
  slug: string;
  reason: string;
  tool: ToolDefinition;
}

/**
 * Server-rendered content below a tool. Tools with a hand-written guide get the
 * full article; every other tool still gets a compact related-tools block so
 * the catalogue is linked together and each page has crawlable text.
 */
export function ToolGuide({
  tool,
  guide,
}: {
  tool: ToolDefinition;
  guide?: ToolGuideData;
}) {
  const related: RelatedTool[] = guide
    ? guide.related.flatMap((item) => {
        const relatedTool = toolsRegistry.find((entry) => entry.slug === item.slug);
        return relatedTool
          ? [{ slug: item.slug, reason: item.reason, tool: relatedTool }]
          : [];
      })
    : fallbackRelated(tool);

  if (!guide) {
    if (related.length === 0) return null;

    return (
      <section className={styles.section} aria-labelledby="related-tools-heading">
        <div className={styles.inner}>
          <header className={styles.head}>
            <p className={`hud-label ${styles.kicker}`}>Keep going</p>
            <h2 id="related-tools-heading" className={styles.title}>
              More PDF tools
            </h2>
          </header>
          <ul className={styles.relatedGrid}>
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/tools/${item.slug}`} className={styles.relatedCard}>
                  <span className={styles.relatedName}>{item.tool.name}</span>
                  <span className={styles.relatedReason}>{item.reason}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section} aria-labelledby="tool-guide-heading">
      <div className={styles.inner}>
        <header className={styles.head}>
          <p className={`hud-label ${styles.kicker}`}>About this tool</p>
          <h2 id="tool-guide-heading" className={styles.title}>
            {guide.heading}
          </h2>
          {guide.summary.map((paragraph) => (
            <p key={paragraph} className={styles.lede}>
              {paragraph}
            </p>
          ))}
        </header>

        <div className={styles.columns}>
          <div className={styles.main}>
            <h3 className={styles.subheading}>Step by step</h3>
            <ol className={styles.steps}>
              {guide.steps.map((step, index) => (
                <li key={step.title} className={styles.step}>
                  <span className={styles.stepNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className={styles.stepTitle}>{step.title}</h4>
                    <p className={styles.stepBody}>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h3 className={styles.subheading}>When to use it</h3>
            <ul className={styles.list}>
              {guide.useCases.map((useCase) => (
                <li key={useCase}>{useCase}</li>
              ))}
            </ul>

            <h3 className={styles.subheading}>Questions</h3>
            <div className={styles.faq}>
              {guide.faq.map((item) => (
                <details key={item.question} className={styles.faqItem}>
                  <summary className={styles.faqQuestion}>
                    {item.question}
                  </summary>
                  <p className={styles.faqAnswer}>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <aside className={styles.aside} aria-labelledby="related-tools-heading">
            <h3 id="related-tools-heading" className={styles.subheading}>
              Related tools
            </h3>
            <ul className={styles.related}>
              {related.map((item) => (
                <li key={item.slug} className={styles.relatedItem}>
                  <Link href={`/tools/${item.slug}`} className={styles.relatedName}>
                    {item.tool.name}
                  </Link>
                  <span className={styles.relatedReason}>{item.reason}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

function fallbackRelated(tool: ToolDefinition): RelatedTool[] {
  const sameCategory = toolsRegistry.filter(
    (entry) => entry.category === tool.category && entry.slug !== tool.slug,
  );
  const pool =
    sameCategory.length > 0
      ? sameCategory
      : toolsRegistry.filter(
          (entry) => entry.status === "implemented" && entry.slug !== tool.slug,
        );

  return pool.slice(0, 4).map((entry) => ({
    slug: entry.slug,
    reason: entry.description,
    tool: entry,
  }));
}

export default ToolGuide;
