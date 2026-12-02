import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { CaseImage } from "../../content/joi";
import { asset } from "../../content/site";
import { figureUi } from "../../content/joi.ko";
import { usePick } from "../../i18n";
import "./CaseFigure.css";

/* ——— Enlarged view (shared by every figure on the page) ——— */

type Zoomed = { src: string; alt: string } | null;
const ZoomContext = createContext<(image: Zoomed) => void>(() => {});

/**
 * Provides one native <dialog> for enlarged screenshots.
 * Esc and the Close button close it; focus returns to the image that opened it.
 */
export function ZoomProvider({ children }: { children: ReactNode }) {
  const [image, setImage] = useState<Zoomed>(null);
  const t = usePick(figureUi);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (image && !dialog.open) dialog.showModal();
    if (!image && dialog.open) dialog.close();
  }, [image]);

  const close = useCallback(() => setImage(null), []);

  return (
    <ZoomContext.Provider value={setImage}>
      {children}
      <dialog
        ref={dialogRef}
        className="zoom"
        aria-label={image ? `${t.enlarged}: ${image.alt}` : t.enlarged}
        onClose={close}
        onClick={(e) => {
          // A click on the backdrop (the dialog itself, not its content) closes it.
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="zoom__bar">
          <button type="button" className="zoom__close" onClick={close} autoFocus>
            {t.close}
          </button>
        </div>
        {image && (
          <div className="zoom__scroll">
            <img className="zoom__img" src={image.src} alt={image.alt} />
          </div>
        )}
      </dialog>
    </ZoomContext.Provider>
  );
}

/* ——— Figure ——— */

type FigureProps = {
  image: CaseImage;
  caption?: ReactNode;
  /** Visual frame behind the image: "surface" (light gray, padded) or "none". */
  frame?: "surface" | "none";
  className?: string;
  /** Load immediately (use for the first visual on the page). */
  priority?: boolean;
  /** Open an enlarged view on click (default). Off: a plain image. */
  zoomable?: boolean;
};

/**
 * A screenshot with an optional caption.
 * Without `src` it shows a labeled placeholder of the same proportions,
 * so the layout is final before the real asset arrives.
 */
export function CaseFigure({ image, caption, frame = "surface", className = "", priority = false, zoomable = true }: FigureProps) {
  const zoom = useContext(ZoomContext);
  const t = usePick(figureUi);
  const src = image.src ? asset(image.src) : null;

  return (
    <figure className={`case-figure case-figure--${frame} ${className}`}>
      <div className="case-figure__frame" style={{ aspectRatio: String(image.ratio) }}>
        {src && !zoomable ? (
          <img
            className="case-figure__img"
            src={src}
            alt={image.alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
          />
        ) : src ? (
          <button type="button" className="case-figure__zoom" onClick={() => zoom({ src, alt: image.alt })}>
            <img
              className="case-figure__img"
              src={src}
              alt={image.alt}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
            />
            <span className="case-figure__hint" aria-hidden="true">
              {t.enlarge}
            </span>
            <span className="visually-hidden">{t.openEnlarged}</span>
          </button>
        ) : (
          <div className="case-figure__placeholder" role="img" aria-label={`${t.placeholder}: ${image.alt}`}>
            <span className="case-figure__placeholder-id" aria-hidden="true">
              {t.image} {image.id}
            </span>
            <span className="case-figure__placeholder-text" aria-hidden="true">
              {image.request}
            </span>
          </div>
        )}
      </div>
      {caption && <figcaption className="case-figure__caption">{caption}</figcaption>}
    </figure>
  );
}
