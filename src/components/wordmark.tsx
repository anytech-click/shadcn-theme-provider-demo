import { cn } from "@/lib/utils";

// The Anytech logo: the letter outlines from the company site's logo, in its
// 1024 × 1024 box. One colour: the tile takes `currentColor` and the letters
// are cut out of it (even-odd fill), so they show whatever sits behind.
const TILE = "M0 0H1024V1024H0Z";

const LETTERS = [
  "M425.484 960H357.516L339.852 902.784H253.068L235.02 960H168.588L257.676 706.56H336.78L425.484 960ZM265.356 857.856H327.564L296.46 755.328L265.356 857.856Z",
  "M683.439 706.56V960H610.095L531.375 822.912L512.175 785.28H511.791L513.327 832.128V960H454.959V706.56H528.303L607.023 843.648L626.223 881.28H626.607L625.071 834.432V706.56H683.439Z",
  "M960 706.56L870.528 867.456V960H804.48V867.456L715.008 706.56H783.36L819.072 776.064L837.888 818.304L857.088 776.064L892.8 706.56H960Z",
];

export function Wordmark({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Anytech"
      viewBox="0 0 1024 1024"
      width={64}
      height={64}
      className={cn("size-16", className)}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d={[TILE, ...LETTERS].join("")}
      />
    </svg>
  );
}
