import Image from "next/image";
import { PROFILE } from "@/lib/content";

/**
 * A portrait as a figure on the sheet: cut out, standing on the grid, with dimension lines.
 * `lines` and `arrows` are paths on a 360 × 450 board that matches the 1100 × 1375 image.
 */
interface Figure {
  src: string;
  alt: string;
  caption: string;
  note?: string;
  lines: string;
  arrows: string;
}

const FIGURES = {
  engineer: {
    src: "/portrait-cutout-2026.webp",
    alt: PROFILE.name,
    caption: "fig. 0 — the engineer",
    note: "not to scale",
    lines: "M143 44V22M241 44V22M143 28H241M22 48H128M22 212H128M28 48V212",
    arrows: "M143 28l7-3v6zM241 28l-7-3v6zM28 48l-3 7h6zM28 212l-3-7h6z",
  },
  standing: {
    src: "/portrait-standing-2026.webp",
    alt: `${PROFILE.name}, standing`,
    caption: "fig. a — portrait, 2026",
    lines: "M85 200V16M276 200V16M85 22H276",
    arrows: "M85 22l7-3v6zM276 22l-7-3v6z",
  },
  tablet: {
    src: "/portrait-tablet-2026.webp",
    alt: `${PROFILE.name} reading on a tablet`,
    caption: "fig. 1 — reading the output",
    lines: "M22 122H122M22 296H40M28 122V296",
    arrows: "M28 122l-3 7h6zM28 296l-3-7h6z",
  },
} satisfies Record<string, Figure>;

export default function PortraitDrawing({
  figure = "engineer",
  priority = false,
}: {
  figure?: keyof typeof FIGURES;
  priority?: boolean;
}) {
  const f: Figure = FIGURES[figure];
  return (
    <figure className="drawing hero-photo portrait-drawing">
      <div>
        <Image
          src={f.src}
          alt={f.alt}
          width={1100}
          height={1375}
          sizes="(max-width: 460px) 100vw, 420px"
          className="photo"
          priority={priority}
        />
        <svg viewBox="0 0 360 450" aria-hidden="true">
          <path className="d-dim" d={f.lines} />
          <path className="portrait-arrow" d={f.arrows} />
        </svg>
      </div>
      <figcaption className="drawing-cap">
        <span>{f.caption}</span>
        {f.note && <span>{f.note}</span>}
      </figcaption>
    </figure>
  );
}
