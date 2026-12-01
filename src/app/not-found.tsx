import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-white px-5 pt-28 pb-20">
      <div className="mx-auto max-w-lg text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0C556D]">
          404 — Page Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#0B1524]">
          The requested page could not be found.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#475569]">
          The page you are looking for may have been moved or renamed. Return to
          the homepage or contact our team.
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            href="/"
            className={`${buttonVariants({ variant: "brand", size: "md" })} w-full sm:w-auto`}
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className={`${buttonVariants({ variant: "outline", size: "md" })} w-full sm:w-auto`}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
