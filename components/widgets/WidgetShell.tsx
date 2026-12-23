import { MousePointerClick } from "lucide-react";
import { Fragment } from "react";
import { ArLine, ArText } from "@/components/mdx/Arabic";
import { UI } from "./i18n";
import type { Bi } from "./types";
import styles from "./widgets.module.css";

/**
 * Server-rendered shell of an interactive widget: kicker, title and caption (both
 * languages), with the client player as children. It has no card: the widget sits directly
 * on the page, and its drawing may run wider than the text (--bleed). Scroll-revealed.
 */
export function WidgetShell({
  name,
  kicker,
  title,
  titleAr,
  caption,
  captionAr,
  children,
}: {
  /** data-widget value, for styling and tests */
  name: string;
  kicker: Bi;
  title: string;
  titleAr?: string;
  caption?: string;
  captionAr?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className={`${styles.widget} reveal`} data-widget={name}>
      <header className={styles.head}>
        <p className={`${styles.kicker} ${styles.split}`}>
          <span>
            <MousePointerClick aria-hidden="true" />
            {UI.interactive.en} · {kicker.en}
          </span>
          <ArLine>
            {/* Piece by piece: isolated together, "· 5" would swap its dot and number. */}
            {[UI.interactive.ar, ...kicker.ar.split(" · ")].map((part, i) => (
              <Fragment key={part}>
                {i ? " · " : null}
                <ArText>{part}</ArText>
              </Fragment>
            ))}
          </ArLine>
        </p>
        <p className={`${styles.title} ${styles.split}`}>
          <span>{title}</span>
          <ArLine>{titleAr}</ArLine>
        </p>
      </header>
      {children}
      {caption ? (
        <figcaption className={styles.caption}>
          {caption}
          <ArLine>{captionAr}</ArLine>
        </figcaption>
      ) : null}
    </figure>
  );
}
