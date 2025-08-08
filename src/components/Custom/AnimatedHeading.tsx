'use client'

import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { setHeroAppearAnimationDone } from '@/store/features/root'
import { getTextFromRichText } from '@/utilities/getTextFromRichText'
import { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import React, { useEffect, useRef, useState } from 'react'

const AnimatedHeading = ({ heading }: { heading: SerializedEditorState }) => {
  const dispatch = useAppDispatch()
  const heroAnimationState = useAppSelector((state) => state.root.heroAppearAnimationDone)
  const [animateState, setAnimateState] = useState(0)
  const animate_state_ref = useRef(animateState)

  const headingText = getTextFromRichText(heading as unknown as SerializedEditorState)

  useEffect(() => {
    if (heroAnimationState === 'pending') return

    const interval = setInterval(() => {
      setAnimateState((prev) => {
        animate_state_ref.current = prev
        return prev + 1
      })

      if (animate_state_ref.current === headingText.length) {
        dispatch(setHeroAppearAnimationDone(true))
        clearInterval(interval)
      }
    }, 500)
  }, [heroAnimationState])

  const headingRows = headingText.map((row, index) => (
    <span
      key={index}
      className={`block max-w-[0px] text-nowrap opacity-0 overflow-hidden 
        ${index < animateState || heroAnimationState === true ? 'max-w-[100%] opacity-100' : ''} 
        transition-[max-width,opacity] duration-500 ease-in-out`}
    >
      {row}
    </span>
  ))

  return <>{headingRows}</>
}

export default AnimatedHeading
