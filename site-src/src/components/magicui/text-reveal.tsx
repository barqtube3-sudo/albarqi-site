"use client"

import { useRef, type ComponentPropsWithoutRef, type FC, type ReactNode } from "react"
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react"

import { cn } from "@/lib/utils"

export interface TextRevealProps extends ComponentPropsWithoutRef<"div"> {
  /** Text to reveal as the user scrolls. */
  children: string
  /** Section height in screens (the text is revealed while it scrolls). */
  screens?: number
}

/** Magic UI "Text Reveal", adapted: brand colours, RTL-safe, and fully visible with reduced motion. */
export const TextReveal: FC<TextRevealProps> = ({ children, className, screens = 2 }) => {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef })
  const words = children.split(" ")

  return (
    <div ref={sectionRef} className={cn("relative z-0", className)} style={{ height: `${screens * 100}svh` }}>
      <div className="sticky top-0 flex h-svh items-center">
        <p className="mx-auto flex w-[min(1120px,100%-36px)] flex-wrap text-[clamp(28px,4.6vw,56px)] leading-[1.5] font-bold md:w-[min(1120px,100%-48px)]">
          {words.map((word, i) => {
            const start = (i / words.length) * 0.8
            const end = start + 0.8 / words.length
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]} reduced={!!reduced}>
                {word}
              </Word>
            )
          })}
        </p>
      </div>
    </div>
  )
}

const Word: FC<{ children: ReactNode; progress: MotionValue<number>; range: [number, number]; reduced: boolean }> = ({
  children,
  progress,
  range,
  reduced,
}) => {
  const opacity = useTransform(progress, range, [0, 1])
  return (
    <span className="relative me-[0.3em]">
      <span className="absolute inset-0 text-[#F2F2ED]/25">{children}</span>
      <motion.span style={reduced ? undefined : { opacity }} className="text-[#F2F2ED]">
        {children}
      </motion.span>
    </span>
  )
}
