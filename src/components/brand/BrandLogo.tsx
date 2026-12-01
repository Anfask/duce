import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/content/site";

interface BrandLogoProps {
  variant?: "color" | "white" | "symbol";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
  priority?: boolean;
}

const colorLockupSizes = {
  sm: { width: 148, height: 26 },
  md: { width: 172, height: 31 },
  lg: { width: 204, height: 36 },
};

const symbolSizes = {
  sm: { width: 28, height: 36 },
  md: { width: 34, height: 43 },
  lg: { width: 42, height: 53 },
};

/**
 * Renders the authentic supplied Cyberduce brand logo cleanly on white surfaces
 * without redrawing, recoloring, or adding decorative animations.
 */
export function BrandLogo({
  variant = "color",
  size = "md",
  href = "/",
  className,
  priority = false,
}: BrandLogoProps) {
  const lockup = colorLockupSizes[size];
  const sym = symbolSizes[size];

  const content =
    variant === "symbol" ? (
      <Image
        src={siteConfig.assets.symbol}
        alt="Cyberduce Information Technologies"
        width={sym.width}
        height={sym.height}
        priority={priority}
        className="h-auto w-auto object-contain select-none"
      />
    ) : variant === "white" ? (
      <Image
        src={siteConfig.assets.logoWhite}
        alt="Cyberduce Information Technologies"
        width={lockup.width}
        height={Math.round(lockup.width * (282 / 1037))}
        priority={priority}
        className="h-auto w-auto object-contain select-none"
      />
    ) : (
      <Image
        src={siteConfig.assets.logoColor}
        alt="Cyberduce Information Technologies"
        width={lockup.width}
        height={lockup.height}
        priority={priority}
        className="h-7 w-auto object-contain select-none sm:h-8"
      />
    );

  if (!href) {
    return <div className={cn("inline-flex items-center", className)}>{content}</div>;
  }

  return (
    <Link
      href={href}
      aria-label="Cyberduce Information Technologies — Home"
      className={cn("inline-flex items-center focus-visible:rounded", className)}
    >
      {content}
    </Link>
  );
}
