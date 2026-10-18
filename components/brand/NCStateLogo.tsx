import Image from "next/image";

/** Official NC State brick artwork, downloaded unchanged from the university. */
export function NCStateLogo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return <Image src="/brand/nc-state-brick.png" alt="NC State University" width={600} height={94}
    priority={priority} className={`nc-state-logo ${className}`} />;
}
