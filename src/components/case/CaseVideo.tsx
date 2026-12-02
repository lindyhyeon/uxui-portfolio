import { useEffect, useRef, useState, type ReactNode } from "react";
import type { CaseVideo as CaseVideoData } from "../../content/joi";
import { videoUi } from "../../content/joi.ko";
import { asset } from "../../content/site";
import { usePick } from "../../i18n";
import "./CaseVideo.css";

type Props = {
  video: CaseVideoData;
  label: string;
  caption?: ReactNode;
  /** Tall phone recording: shown near its design size in the middle of the box. */
  portrait?: boolean;
};

/**
 * Silent prototype recording.
 * - Loops only while on screen; pauses when scrolled away.
 * - A visible button pauses or plays it at any time.
 * - With "reduce motion" on, it never starts by itself: the poster frame shows until the button is pressed.
 */
export function CaseVideo({ video, label, caption, portrait = false }: Props) {
  const t = usePick(videoUi);
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // Set once the viewer presses pause; stops scrolling from restarting the video.
  const userPaused = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!reduce.matches && !userPaused.current) el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    } else {
      userPaused.current = true;
      el.pause();
    }
  };

  return (
    <figure className={`case-video${portrait ? " case-video--portrait" : ""}`}>
      <div className="case-video__frame">
        <video
          ref={ref}
          className="case-video__media"
          src={asset(video.src)}
          poster={asset(video.poster)}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={label}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <button
          type="button"
          className="case-video__toggle"
          onClick={toggle}
          aria-label={playing ? t.pause : t.play}
        >
          {playing ? (
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <rect x="4" y="3" width="3" height="10" rx="1" />
              <rect x="9" y="3" width="3" height="10" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5Z" />
            </svg>
          )}
        </button>
      </div>
      {caption && (
        <figcaption className="case-figure__caption">{caption}</figcaption>
      )}
    </figure>
  );
}
