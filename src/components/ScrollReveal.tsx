'use client'
import { useEffect } from 'react'

export default function ScrollReveal() {
  useEffect(() => {
    // Only activate animations if JS is running
    document.body.classList.add('js-ready')

    const timer = setTimeout(() => {
      const els = document.querySelectorAll('.reveal')
      const obs = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        }),
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      )
      els.forEach((el) => obs.observe(el))
      return () => obs.disconnect()
    }, 80)

    return () => clearTimeout(timer)
  }, [])
  return null
}
