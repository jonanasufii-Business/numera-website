import Image from "next/image";
import Link from "next/link";

type Props = { height?: number; className?: string; priority?: boolean };

/** Official Numera wordmark (supplied artwork, transparent PNG). */
export function Logo({ height = 30, className, priority }: Props) {
  // trimmed artwork ratio 800 × 293
  const width = Math.round((height * 800) / 293);
  return (
    <Link href="/" className={className} aria-label="Numera home">
      <Image
        src="/brand/numera-wordmark.png"
        alt="Numera"
        width={width}
        height={height}
        priority={priority}
        sizes={`${width}px`}
      />
    </Link>
  );
}
