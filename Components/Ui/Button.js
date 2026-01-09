import { forwardRef } from "react";

const variants = {
  pill: "rounded-full bg-primary text-primary-foreground font-semibold hover:shadow-[0_0_30px_hsl(186_100%_50%/0.5)] hover:scale-[1.02] active:scale-[0.98]",
  pillOutline: "rounded-full border border-border bg-transparent text-foreground font-semibold hover:border-primary hover:text-primary hover:shadow-[0_0_20px_hsl(186_100%_50%/0.3)] hover:scale-[1.02] active:scale-[0.98]",
  glass: "rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-foreground font-medium hover:bg-white/10 hover:border-white/20",
};

const sizes = {
  lg: "h-12 px-8 text-base",
  xl: "h-14 px-10 text-lg",
};

const Button = forwardRef(({ variant = "pill", size = "lg", className = "", children, ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-300 focus:outline-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = "Button";
export { Button };
