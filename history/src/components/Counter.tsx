import { useEffect, useRef, useState } from 'react'
import { useInView, animate } from 'framer-motion'

/* 进入视口后数字滚动计数 */
export function Counter({
  to,
  duration = 1.4,
  format = (n: number) => Math.round(n).toLocaleString('en-US'),
}: {
  to: number
  duration?: number
  format?: (n: number) => string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    })
    return () => controls.stop()
  }, [inView, to, duration])

  return <span ref={ref}>{format(display)}</span>
}
