import { cn } from "@/lib/utils";

/*
 * The two products' marks, chosen on 2026-11-28 from the logo canvas.
 *
 * Diwan: the letter د in a thick white stroke, with a gold dot.
 * Mizan: two equal circles on a pivot, debit and credit in balance.
 *
 * Both sit on the same sky blue tile with white and gold, so they read as one
 * family; the shape alone tells them apart. Drawn here rather than loaded as
 * images so they stay sharp at any size and cost no request. The same
 * artwork is in public/products/ for anyone who needs the files.
 */

const TILE = "#2E9BE6";
const INK = "#FFFFFF";
const GOLD = "#F4C542";

type MarkProps = {
  className?: string;
  /* Decorative beside the product's written name; give a title when it stands alone. */
  title?: string;
};

function Tile({ className, title, children }: MarkProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("h-12 w-12 shrink-0", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="120" height="120" rx="30" fill={TILE} />
      <g transform="translate(18 18) scale(0.84)">{children}</g>
    </svg>
  );
}

export function DiwanMark(props: MarkProps) {
  return (
    <Tile {...props}>
      <path d="M34 26 L64 50 Q72 58 64 68 H28" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="74" cy="80" r="6" fill={GOLD} />
    </Tile>
  );
}

export function MizanMark(props: MarkProps) {
  return (
    <Tile {...props}>
      <circle cx="34" cy="46" r="15" fill="none" stroke={INK} strokeWidth="6" />
      <circle cx="66" cy="46" r="15" fill={GOLD} />
      <path d="M14 68 H86" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M50 68 L42 82 H58 Z" fill={INK} />
    </Tile>
  );
}

export const productMarks = { diwan: DiwanMark, mizan: MizanMark } as const;
