import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#083183]",
  {
    variants: {
      variant: {
        brand:
          "bg-[#083183] text-white hover:bg-[#062666] border border-[#083183]",
        emerald:
          "bg-[#309A5F] text-white hover:bg-[#267E4D] border border-[#309A5F]",
        outline:
          "border border-slate-300 bg-white text-[#0B1524] hover:border-[#083183] hover:text-[#083183]",
        subtle:
          "bg-slate-100 text-[#0B1524] border border-slate-200 hover:bg-slate-200/80",
        ghost:
          "text-slate-600 hover:text-[#0B1524] hover:bg-slate-100",
      },
      size: {
        sm: "h-9 px-4 text-xs rounded-md",
        md: "h-11 px-5 text-sm rounded-md",
        lg: "h-12 px-6 text-sm sm:text-base rounded-md",
        icon: "h-10 w-10 rounded-md",
      },
    },
    defaultVariants: {
      variant: "brand",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
