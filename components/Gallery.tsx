"use client";
import Image, { type StaticImageData } from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { Expand, Minus, Plus, X, ArrowLeft, ArrowRight } from "lucide-react";
type Slide = {
  desktop: StaticImageData;
  mobile: StaticImageData;
  alt: string;
  title: string;
};
export default function Gallery({
  slides,
  start,
  children,
}: {
  slides: Slide[];
  start: number;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(start);
  const [mobile, setMobile] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [active, setActive] = useState(false);
  const slide = slides[index],
    image = mobile ? slide.mobile : slide.desktop;
  function open() {
    setStatus("loading");
    setIndex(start);
    setMobile(matchMedia("(max-width:760px)").matches);
    setZoom(1);
    setActive(true);
    dialog.current?.showModal();
  }
  function resize(next: number) {
    const target = Math.max(1, Math.min(5, next));
    const box = stage.current;
    if (!box || target === zoom) return;
    // Keep the point under the viewport center stationary during magnification.
    const x = (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth;
    const y = (box.scrollTop + box.clientHeight / 2) / box.scrollHeight;
    setZoom(target);
    requestAnimationFrame(() =>
      box.scrollTo(
        box.scrollWidth * x - box.clientWidth / 2,
        box.scrollHeight * y - box.clientHeight / 2,
      ),
    );
  }
  function change() {
    setStatus("loading");
    setIndex(1 - index);
    setZoom(1);
  }
  return (
    <>
      <button
        type="button"
        ref={trigger}
        className="preview"
        aria-label={"Enlarge " + slides[start].title}
        aria-haspopup="dialog"
        onClick={open}
      >
        {children}
        <span>
          <Expand /> Enlarge
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label="Product screenshots"
        onClose={() => {
          setActive(false);
          trigger.current?.focus({ preventScroll: true });
        }}
        onKeyDown={(e) => {
          if (e.ctrlKey || e.metaKey || e.altKey) return;
          if (e.key === "+" || e.key === "=") resize(zoom + 1);
          if (e.key === "-") resize(zoom - 1);
          if (e.key === "0") resize(1);
          if (e.key.startsWith("Arrow")) {
            e.preventDefault();
            if (zoom === 1) {
              if (["ArrowLeft", "ArrowRight"].includes(e.key)) change();
              return;
            }
            stage.current?.scrollBy(
              { ArrowLeft: -90, ArrowRight: 90 }[e.key] ?? 0,
              { ArrowUp: -90, ArrowDown: 90 }[e.key] ?? 0,
            );
          }
        }}
      >
        <div className="viewerHead">
          <strong aria-live="polite">
            {index + 1} / 2 · {slide.title}
          </strong>
          <button
            aria-label="Close gallery"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        {active && (
          <div
            className="stage"
            data-status={status}
            ref={stage}
            tabIndex={0}
            role="region"
            aria-label="Image inspection. Use plus and minus to zoom, arrow keys to pan, zero to fit."
            onPointerDown={(e) => {
              if (e.pointerType === "mouse" && zoom > 1) {
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = { x: e.clientX, y: e.clientY };
              }
            }}
            onLostPointerCapture={() => (drag.current = null)}
            onPointerMove={(e) => {
              if (!drag.current || !e.buttons) return;
              e.currentTarget.scrollBy(
                drag.current.x - e.clientX,
                drag.current.y - e.clientY,
              );
              drag.current = { x: e.clientX, y: e.clientY };
            }}
          >
            {status !== "ready" && (
              <span className="loading" role="status">
                {status === "error"
                  ? "Image unavailable. Try another view."
                  : "Loading " + slide.title + "…"}
              </span>
            )}
            <Image
              placeholder="blur"
              onLoad={() => setStatus("ready")}
              onError={() => setStatus("error")}
              key={image.src}
              src={image}
              alt={slide.alt}
              unoptimized
              draggable={false}
              loading="eager"
              style={{
                width:
                  "min(" +
                  100 * zoom +
                  "cqw," +
                  (100 * zoom * image.width) / image.height +
                  "cqh)",
                cursor: zoom > 1 ? "grab" : "auto",
              }}
            />
          </div>
        )}
        <p aria-live="polite">{slide.alt}. Local demo data.</p>
        <div className="controls">
          <button aria-label="Previous screenshot" onClick={change}>
            <ArrowLeft />
          </button>
          <button
            aria-label="Zoom out"
            disabled={zoom === 1}
            onClick={() => resize(zoom - 1)}
          >
            <Minus />
          </button>
          <button
            aria-label={zoom + "× · Fit image"}
            title="Fit image"
            onClick={() => resize(1)}
          >
            {zoom}×
          </button>
          <button
            aria-label="Zoom in"
            disabled={zoom === 5}
            onClick={() => resize(zoom + 1)}
          >
            <Plus />
          </button>
          <button
            onClick={() => {
              setStatus("loading");
              setMobile(!mobile);
              setZoom(1);
            }}
          >
            {mobile ? "Desktop" : "Mobile"}
          </button>
          <button aria-label="Next screenshot" onClick={change}>
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </>
  );
}
