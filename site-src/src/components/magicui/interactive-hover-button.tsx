import { ArrowLeft } from "lucide-react"
import type { AnchorHTMLAttributes } from "react"

import { cn } from "@/lib/utils"

/** Magic UI "Interactive Hover Button", adapted: renders a link, RTL arrow, brand colours. */
export function InteractiveHoverButton({ children, className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(
        "group relative inline-flex min-h-12 w-auto cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-accent bg-transparent px-8 text-center text-[17px] font-semibold text-accent no-underline",
        className
      )}
      {...props}
    >
      <span className="flex items-center justify-center gap-2.5">
        <span className="h-2 w-2 rounded-full bg-accent transition-all duration-300 group-hover:scale-[100.8] motion-reduce:transition-none" />
        <span className="inline-block transition-all duration-300 group-hover:-translate-x-12 group-hover:opacity-0 motion-reduce:transition-none">
          {children}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 z-10 flex translate-x-12 items-center justify-center gap-2 text-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none"
      >
        <span>{children}</span>
        <ArrowLeft size={20} />
      </span>
    </a>
  )
}
