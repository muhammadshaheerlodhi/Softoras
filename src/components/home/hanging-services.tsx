'use client'

import Link from 'next/link'
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import type { Service } from '@/content/site'

type HangingServicesProps = {
  services: Service[]
}

/** Softoras short tags for the garment cards (cyan branding, Softoras copy). */
const SERVICE_TAGS: Record<string, string> = {
  'software-products': 'Products',
  'ai-agents-bots': 'AI',
  'crm-gohighlevel': 'CRM',
  'ai-automation': 'Automation',
  'web-development': 'Web',
  'cloud-servers': 'Cloud',
  'business-systems': 'Systems',
  'custom-websites': 'Design',
}

const CARD_W = 200
const CARD_H = 310
const ASPECT = CARD_W / CARD_H
const IDLE_ANGLE = -68
const PERSPECTIVE = 1100
const SLOT_RATIO = 0.44
const END_PAD_RATIO = 0.62
const HANGER_RATIO = 0.2
const MIN_CARD_H = 200
const MAX_CARD_H = 340

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  return reduced
}

function useElementWidth(ref: { current: HTMLElement | null }) {
  const [width, setWidth] = useState(0)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setWidth(el.clientWidth)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return width
}

/**
 * Hanger SVG in a 200×72 viewBox (fightforwardmsp-style).
 * Nearly-closed hook loop centered on HANGER_HOOK_SEAT_Y so the rod
 * passes through the loop; triangle body + stem hang below.
 */
const HANGER_VB_H = 72
/** ViewBox Y of the rod center inside the hook loop. */
const HANGER_HOOK_SEAT_Y = 12

function HangerGlyph({ width, height }: { width: number; height: number }) {
  return (
    <svg
      className="services-rail-hanger"
      width={width}
      height={height}
      viewBox={`0 0 200 ${HANGER_VB_H}`}
      preserveAspectRatio="none"
      aria-hidden
      focusable="false"
    >
      {/*
        Nearly-closed hook loop: apex ~y=4, seat center y=12, neck join y=22.
        Rod (~0.42rem) sits inside this loop.
      */}
      <path
        className="services-rail-hanger-wire"
        d="M100 22 C108 22 114 18 114 12 C114 5.5 108 3 100 3 C92 3 86 5.5 86 12 C86 16 88.5 19.5 93 21"
        fill="none"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      <path
        className="services-rail-hanger-wire"
        d="M100 22 L100 34"
        fill="none"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      <path
        className="services-rail-hanger-wire"
        d="M100 34 L28 60 C22 62 22 66 28 66 L172 66 C178 66 178 62 172 60 Z"
        fill="none"
        strokeWidth="3.3"
        strokeLinejoin="round"
      />
      <path className="services-rail-hanger-stem" d="M100 66 L100 72" strokeWidth="3" />
    </svg>
  )
}

type PhysicsState = {
  x: number
  vx: number
  ang: number
  va: number
  sw: number
  vs: number
}

function ServiceGarmentFace({ item }: { item: Service }) {
  const tag = SERVICE_TAGS[item.slug] ?? item.points[0] ?? 'Service'

  return (
    <>
      <span className="services-rail-card-accent" aria-hidden />
      <span className="services-rail-eyelet" aria-hidden />
      <span className="services-rail-tag">{tag}</span>
      <span className="services-rail-icon" aria-hidden>
        {item.icon}
      </span>
      <span className="services-rail-title">{item.title}</span>
      <span className="services-rail-copy">{item.description}</span>
      <span className="services-rail-cta">
        Learn more
        <span aria-hidden> →</span>
      </span>
    </>
  )
}

export default function HangingServices({ services }: HangingServicesProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Array<HTMLDivElement | null>>([])
  const physicsRef = useRef<PhysicsState[]>([])
  const activeRef = useRef<number | null>(null)
  const rafRef = useRef(0)
  const runningRef = useRef(false)
  const labelId = useId()

  const reduced = usePrefersReducedMotion()
  const width = useElementWidth(rootRef)
  const count = services.length

  const [active, setActive] = useState<number | null>(null)
  const [ready, setReady] = useState(false)

  activeRef.current = active

  const metrics = useMemo(() => {
    const usable = Math.max(width, 320)
    // Fit the overlapping row into the available width.
    const heightFromWidth =
      usable / ((count - 1) * SLOT_RATIO * ASPECT + ASPECT + END_PAD_RATIO * ASPECT)
    const cardH = Math.max(MIN_CARD_H, Math.min(MAX_CARD_H, heightFromWidth || MIN_CARD_H))
    const cardW = cardH * ASPECT
    const hangerH = cardH * HANGER_RATIO
    const slot = cardW * SLOT_RATIO
    const hangSpan = (count - 1) * slot + cardW
    const trackW = hangSpan + END_PAD_RATIO * cardW
    // Center the visible hanger span; keep END_PAD as overflow room when a card flattens.
    const offset = Math.max(0, (usable - hangSpan) / 2)
    const centers = services.map((_, index) => offset + cardW / 2 + index * slot)
    // Rod center aligns with hook-seat Y in the hanger viewBox (items start at top: 0).
    const hookSeatY = (HANGER_HOOK_SEAT_Y / HANGER_VB_H) * hangerH
    return {
      cardH,
      cardW,
      hangerH,
      hookSeatY,
      slot,
      trackW,
      hangSpan,
      offset,
      centers,
      totalH: hangerH + cardH + 48,
    }
  }, [width, count, services])

  const applyTransforms = useCallback(() => {
    const activeIndex = activeRef.current
    physicsRef.current.forEach((state, index) => {
      const move = itemRefs.current[index]
      if (!move) return
      const swing = move.querySelector<HTMLElement>('[data-rail-swing]')
      const turn = move.querySelector<HTMLElement>('[data-rail-turn]')
      if (swing) swing.style.transform = `rotate(${state.sw}deg)`
      if (turn) {
        turn.style.transform = `perspective(${PERSPECTIVE}px) rotateY(${state.ang}deg)`
      }
      move.style.transform = `translate3d(${state.x - metrics.cardW / 2}px, 0, 0)`
      move.style.zIndex = String(activeIndex === index ? 50 : 10 + index)
    })
  }, [metrics.cardW])

  const stepPhysics = useCallback(
    (now: number) => {
      const targets = metrics.centers
      const activeIndex = activeRef.current
      let dirty = false

      if (physicsRef.current.length !== count) {
        physicsRef.current = targets.map((x) => ({
          x,
          vx: 0,
          ang: IDLE_ANGLE,
          va: 0,
          sw: 0,
          vs: 0,
        }))
      }

      physicsRef.current.forEach((state, index) => {
        const targetX = targets[index] ?? state.x
        const targetAng = activeIndex === index ? 0 : IDLE_ANGLE

        if (reduced) {
          state.x = targetX
          state.ang = 0
          state.sw = 0
          state.vx = 0
          state.va = 0
          state.vs = 0
          return
        }

        state.vx = (state.vx + (targetX - state.x) * 0.045) * 0.6
        state.x += state.vx
        state.va = (state.va + (targetAng - state.ang) * 0.05) * 0.6
        state.ang += state.va

        const swayTarget = Math.sin(now * 9e-4 + index * 0.9) * 0.6
        state.vs = (state.vs + (swayTarget - state.sw) * 0.03 - state.vx * 0.012) * 0.62
        state.sw = Math.max(-3.5, Math.min(3.5, state.sw + state.vs))

        if (
          Math.abs(targetX - state.x) > 0.3 ||
          Math.abs(state.vx) > 0.05 ||
          Math.abs(targetAng - state.ang) > 0.2 ||
          Math.abs(state.sw - swayTarget) > 0.08 ||
          Math.abs(state.vs) > 0.02
        ) {
          dirty = true
        }
      })

      applyTransforms()
      return dirty
    },
    [applyTransforms, count, metrics.centers, reduced],
  )

  const startLoop = useCallback(() => {
    if (runningRef.current || reduced) return
    runningRef.current = true
    const tick = (now: number) => {
      const dirty = stepPhysics(now)
      if (dirty) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        runningRef.current = false
      }
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [reduced, stepPhysics])

  useEffect(() => {
    cancelAnimationFrame(rafRef.current)
    runningRef.current = false

    physicsRef.current = metrics.centers.map((x) => ({
      x,
      vx: 0,
      ang: reduced ? 0 : IDLE_ANGLE,
      va: 0,
      sw: 0,
      vs: 0,
    }))
    applyTransforms()
    setReady(true)

    if (!reduced) startLoop()

    return () => {
      cancelAnimationFrame(rafRef.current)
      runningRef.current = false
    }
  }, [metrics.centers, reduced, applyTransforms, startLoop])

  useEffect(() => {
    if (reduced) {
      applyTransforms()
      return
    }
    startLoop()
  }, [active, reduced, startLoop, applyTransforms])

  const activate = useCallback(
    (index: number | null) => {
      setActive(index)
      if (!reduced) startLoop()
    },
    [reduced, startLoop],
  )

  const pickIndexFromX = useCallback(
    (x: number, current: number | null) => {
      // Hysteresis: keep the active slot until the pointer clearly leaves it.
      if (current !== null) {
        const keepRadius = metrics.slot * 0.72
        const currentCenter = metrics.centers[current]
        if (currentCenter !== undefined && Math.abs(currentCenter - x) <= keepRadius) {
          return current
        }
      }

      let best: number | null = null
      let bestDist = Number.POSITIVE_INFINITY
      metrics.centers.forEach((center, index) => {
        const dist = Math.abs(center - x)
        if (dist < bestDist) {
          bestDist = dist
          best = index
        }
      })

      const hitRadius = metrics.slot * 0.55 + metrics.cardW * 0.22
      return best !== null && bestDist <= hitRadius ? best : null
    },
    [metrics.cardW, metrics.centers, metrics.slot],
  )

  const onTrackPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    const track = trackRef.current
    if (!track) return
    const x = event.clientX - track.getBoundingClientRect().left
    const next = pickIndexFromX(x, activeRef.current)
    if (next !== activeRef.current) activate(next)
  }

  const onTrackPointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
      activate(null)
    }
  }

  const onItemKeyDown = (index: number) => (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      const next = Math.min(count - 1, index + 1)
      activate(next)
      itemRefs.current[next]?.focus()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      const prev = Math.max(0, index - 1)
      activate(prev)
      itemRefs.current[prev]?.focus()
    } else if (event.key === 'Escape') {
      activate(null)
    }
  }

  if (reduced) {
    return (
      <div className="services-rail services-rail-reduced" aria-labelledby={labelId}>
        <p id={labelId} className="sr-only">
          Softoras services
        </p>
        <div className="services-rail-reduced-grid">
          {services.map((item) => (
            <Link key={item.slug} href={`/services/${item.slug}`} className="services-rail-card services-rail-card-static">
              <ServiceGarmentFace item={item} />
            </Link>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      className={`services-rail${ready ? ' is-ready' : ''}`}
      aria-labelledby={labelId}
    >
      <p id={labelId} className="sr-only">
        Softoras services on a hanger rail. Hover or focus a card to face it forward.
      </p>

      <div className="services-rail-scroller">
        <div
          ref={trackRef}
          className="services-rail-track"
          onPointerMove={onTrackPointerMove}
          onPointerLeave={onTrackPointerLeave}
          style={
            {
              height: metrics.totalH,
              minWidth: Math.max(width, metrics.trackW + 24),
            } as CSSProperties
          }
        >
          <div
            className="services-rail-pole"
            aria-hidden
            style={{
              // Pole box is 1rem tall with the bar centered → top = seat − 0.5rem.
              top: `calc(${metrics.hookSeatY}px - 0.5rem)`,
              left: Math.max(0, metrics.offset - 10),
              width: metrics.hangSpan + 20,
              right: 'auto',
            }}
          >
            <span className="services-rail-pole-bar" />
            <span className="services-rail-pole-end services-rail-pole-end-left" />
            <span className="services-rail-pole-end services-rail-pole-end-right" />
          </div>

          <div
            className="services-rail-glow"
            aria-hidden
            style={{
              left: `${Math.max(3, (metrics.offset / Math.max(width, 1)) * 100)}%`,
              width: `${Math.min(94, (metrics.hangSpan / Math.max(width, 1)) * 100)}%`,
              right: 'auto',
            }}
          />

          {services.map((item, index) => {
            const isActive = active === index
            return (
              <div
                key={item.slug}
                ref={(node) => {
                  itemRefs.current[index] = node
                }}
                className={`services-rail-item${isActive ? ' is-active' : ''}`}
                data-rail-move
                tabIndex={0}
                role="group"
                aria-label={item.title}
                aria-current={isActive ? 'true' : undefined}
                onFocus={() => activate(index)}
                onClick={() => activate(index)}
                onKeyDown={onItemKeyDown(index)}
                style={
                  {
                    width: metrics.cardW,
                    ['--rail-card-h' as string]: `${metrics.cardH}px`,
                    ['--rail-font' as string]: `${(metrics.cardH / CARD_H) * 16}px`,
                  } as CSSProperties
                }
              >
                <div className="services-rail-swing" data-rail-swing>
                  <div className="services-rail-hanger-wrap" style={{ height: metrics.hangerH }}>
                    <HangerGlyph width={metrics.cardW * 0.92} height={metrics.hangerH} />
                  </div>
                  <div className="services-rail-turn" data-rail-turn>
                    <Link
                      href={`/services/${item.slug}`}
                      className="services-rail-card"
                      style={{ width: metrics.cardW, height: metrics.cardH, fontSize: 'var(--rail-font)' }}
                    >
                      <ServiceGarmentFace item={item} />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="services-rail-caption" aria-live="polite">
        {active !== null ? (
          <>
            <strong>{services[active]?.title}</strong>
            <span>{services[active]?.description}</span>
          </>
        ) : (
          <span>Hover, tap, or focus a service to bring it forward on the rail.</span>
        )}
      </div>
    </div>
  )
}
