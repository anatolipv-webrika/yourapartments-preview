'use client'

import React, { useEffect } from 'react'

const ObserverWrapper = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        // const animationClass = entry.target.getAttribute('data-animation')
        // const revserseAnimationClass = `${animationClass}_reverse`
        if (entry.isIntersecting) {
          const section = document.getElementById(entry.target.id)

          const targets = section?.querySelectorAll('.REF_IMAGE_REVEAL')

          if (!!targets?.length) {
            targets.forEach((target) => {
              target.classList.add('image-slide-animation-reverse')
            })
          }
        }
      },
      {
        root: null,
        threshold: 0.3,
      },
    )

    const elements = document.querySelectorAll('.observe-me')

    elements.forEach((element) => {
      observer.observe(element)
    })
  }, [])

  return <>{children}</>
}

export default ObserverWrapper
