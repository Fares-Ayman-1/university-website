"use client";

import { Maximize2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ArLine } from "@/components/mdx/Arabic";
import styles from "./Enlarge.module.css";

/**
 * A drawing that always fits its column whole, with no sideways scrolling. On phones, where
 * fitting makes the labels small, a button opens it full screen, turned on its side to use
 * the long edge.
 *
 * `children` is rendered again inside the dialog, so it must not own refs. `controls` go
 * beside the enlarged drawing, for widgets that can be stepped from there.
 */
export function Enlarge({
  ratio,
  label,
  controls,
  enlarged,
  children,
}: {
  /** The drawing's width / height */
  ratio: number;
  /** Names the dialog */
  label: string;
  controls?: React.ReactNode;
  /** The dialog's copy of the drawing, when it can't be the same as `children` */
  enlarged?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) dialog.showModal();
  }, [open]);

  return (
    <>
      {children}
      <button type="button" className={styles.open} onClick={() => setOpen(true)} aria-haspopup="dialog">
        <Maximize2 aria-hidden="true" />
        <span>Enlarge</span>
        <ArLine inline>تكبير</ArLine>
      </button>
      {open ? (
        <dialog ref={dialogRef} className={styles.dialog} aria-label={label} onClose={() => setOpen(false)}>
          <div className={styles.turn}>
            <div className={styles.drawing}>
              <div className={styles.fit} style={{ "--ratio": ratio } as React.CSSProperties}>
                {enlarged ?? children}
              </div>
            </div>
            <div className={styles.side}>
              <button type="button" className={styles.close} onClick={() => dialogRef.current?.close()} aria-label="Close · إغلاق" title="Close · إغلاق">
                <X aria-hidden="true" />
              </button>
              {controls}
            </div>
          </div>
        </dialog>
      ) : null}
    </>
  );
}
