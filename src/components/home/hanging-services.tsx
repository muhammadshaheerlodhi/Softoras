'use client'

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import ServiceCardLink from '@/components/ui/service-card-link'
import type { Service } from '@/content/site'

type HangingServicesProps = {
  services: Service[]
}

function chunkServices(items: Service[], size: number) {
  const rows: Service[][] = []
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size))
  }
  return rows
}

function useHangColumns() {
  const [columns, setColumns] = useState(3)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px)')
    const tablet = window.matchMedia('(min-width: 640px)')
    const sync = () => {
      if (desktop.matches) setColumns(3)
      else if (tablet.matches) setColumns(2)
      else setColumns(1)
    }
    sync()
    desktop.addEventListener('change', sync)
    tablet.addEventListener('change', sync)
    return () => {
      desktop.removeEventListener('change', sync)
      tablet.removeEventListener('change', sync)
    }
  }, [])

  return columns
}

function HangerGlyph() {
  return (
    <svg className="services-hang-hanger" viewBox="0 0 180 100" aria-hidden focusable="false">
      {/* C-shaped hook centered on the neck — rail sits in the open curl */}
      <path
        className="services-hang-hanger-wire"
        d="M90 38c0-14 10.8-24 23-24 11.5 0 20.5 8.4 20.5 19.2 0 8.6-5.8 15.4-14.2 17.4"
        fill="none"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      {/* Neck into triangle apex */}
      <path
        className="services-hang-hanger-wire"
        d="M90 38v14"
        fill="none"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      {/* Shoulder triangle */}
      <path
        className="services-hang-hanger-wire"
        d="M90 52L34 86h112L90 52Z"
        fill="none"
        strokeWidth="3.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Stem into card eyelet */}
      <path
        className="services-hang-hanger-stem"
        d="M90 86v14"
        fill="none"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function HangingServiceItem({ item, index }: { item: Service; index: number }) {
  const itemRef = useRef<HTMLDivElement>(null)
  const [nudge, setNudge] = useState(0)
  const reduceMotionRef = useRef(false)
  const rafRef = useRef(0)
  const velocityRef = useRef(0)
  const angleRef = useRef(0)
  const targetRef = useRef(0)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduceMotionRef.current = media.matches
    const onChange = () => {
      reduceMotionRef.current = media.matches
      if (media.matches) {
        cancelAnimationFrame(rafRef.current)
        angleRef.current = 0
        velocityRef.current = 0
        targetRef.current = 0
        setNudge(0)
      }
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = itemRef.current
    if (!el) return

    const tick = () => {
      const spring = 0.09
      const damping = 0.84
      const force = (targetRef.current - angleRef.current) * spring
      velocityRef.current = (velocityRef.current + force) * damping
      angleRef.current += velocityRef.current

      if (Math.abs(velocityRef.current) < 0.012 && Math.abs(targetRef.current - angleRef.current) < 0.02) {
        angleRef.current = targetRef.current
        velocityRef.current = 0
        setNudge(angleRef.current)
        return
      }

      setNudge(angleRef.current)
      rafRef.current = requestAnimationFrame(tick)
    }

    const kick = (next: number) => {
      if (reduceMotionRef.current) return
      targetRef.current = Math.max(-3.2, Math.min(3.2, next))
      cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(tick)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (reduceMotionRef.current) return
      const rect = el.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      kick(x * -5.2)
    }

    const onPointerLeave = () => kick(0)

    el.addEventListener('pointermove', onPointerMove)
    el.addEventListener('pointerleave', onPointerLeave)
    el.addEventListener('pointercancel', onPointerLeave)

    return () => {
      cancelAnimationFrame(rafRef.current)
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerleave', onPointerLeave)
      el.removeEventListener('pointercancel', onPointerLeave)
    }
  }, [])

  return (
    <div
      ref={itemRef}
      className="services-hang-item"
      style={
        {
          '--hang-delay': `${(index % 6) * 0.38}s`,
          '--hang-duration': `${4.8 + (index % 4) * 0.4}s`,
          '--hang-nudge': `${nudge}deg`,
        } as CSSProperties
      }
    >
      <div className="services-hang-mount" aria-hidden>
        <HangerGlyph />
      </div>
      <div className="services-hang-card">
        <span className="services-hang-eyelet" aria-hidden />
        <ServiceCardLink item={item} />
      </div>
    </div>
  )
}

export default function HangingServices({ services }: HangingServicesProps) {
  const columns = useHangColumns()
  const rows = useMemo(() => chunkServices(services, columns), [services, columns])

  return (
    <div className="services-hang">
      {rows.map((row, rowIndex) => (
        <div key={`hang-row-${rowIndex}`} className="services-hang-row">
          <div className="services-hang-rail" aria-hidden>
            <span className="services-hang-rail-bar" />
            <span className="services-hang-rail-end services-hang-rail-end-left" />
            <span className="services-hang-rail-end services-hang-rail-end-right" />
          </div>
          <div
            className="services-hang-row-grid"
            style={{ '--hang-cols': String(Math.max(row.length, 1)) } as CSSProperties}
          >
            {row.map((item, colIndex) => (
              <HangingServiceItem
                key={item.slug}
                item={item}
                index={rowIndex * columns + colIndex}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
