import ScrollReveal from "./scroll-reveal";

export const Divider = ({ className, delay }: { className?: string, delay?: string }) => (
  <ScrollReveal className={`w-8 border border-font h-0 ${className}`} side="left" delay={delay}/>
)