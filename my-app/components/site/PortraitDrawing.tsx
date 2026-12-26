import Image from "next/image";
import { PROFILE } from "@/lib/content";

/** The portrait as a figure on the sheet: cut out, standing on the grid, with dimension lines. */
export default function PortraitDrawing() {
  return (
    <figure className="drawing hero-photo portrait-drawing">
      <div>
        <Image
          src="/portrait-cutout-2026.webp"
          alt={PROFILE.name}
          width={1100}
          height={1375}
          sizes="(max-width: 460px) 100vw, 420px"
          className="photo"
          priority
        />
        <svg viewBox="0 0 360 450" aria-hidden="true">
          <path className="d-dim" d="M143 44V22M241 44V22M143 28H241M22 48H128M22 212H128M28 48V212" />
          <path className="portrait-arrow" d="M143 28l7-3v6zM241 28l-7-3v6zM28 48l-3 7h6zM28 212l-3-7h6z" />
        </svg>
      </div>
      <figcaption className="drawing-cap">
        <span>fig. 0 — the engineer</span>
        <span>not to scale</span>
      </figcaption>
    </figure>
  );
}
