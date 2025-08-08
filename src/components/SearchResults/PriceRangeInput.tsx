import { useState, useEffect, FC, ChangeEvent } from 'react'
import '../../styles/inputs.scss'

interface PriceRangeProps {
  min: number
  max: number
  step?: number
  initialMin?: number
  initialMax?: number
  onChange: (values: { min: number; max: number }) => void
  isResetPriceRange: boolean
  setIsResetPriceRange: React.Dispatch<React.SetStateAction<boolean>>
}

const PriceRange: FC<PriceRangeProps> = ({
  min,
  max,
  step = 1,
  initialMin,
  initialMax,
  onChange,
  isResetPriceRange,
  setIsResetPriceRange,
}) => {
  const [minValue, setMinValue] = useState<number>(initialMin ?? min)
  const [maxValue, setMaxValue] = useState<number>(initialMax ?? max)

  // Ensure minValue < maxValue on external prop changes
  useEffect(() => {
    setMinValue((prev) => Math.min(prev, max - step))
    setMaxValue((prev) => Math.max(prev, min + step))
  }, [min, max, step])

  // Notify parent of changes
  useEffect(() => {
    onChange({ min: minValue, max: maxValue })
  }, [minValue, maxValue, onChange])

  useEffect(() => {
    if (isResetPriceRange) {
      setMinValue(0)
      setMaxValue(1000)

      setIsResetPriceRange(false)
    }
  }, [isResetPriceRange])

  const handleMinChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), maxValue - step)
    setMinValue(value)
  }

  const handleMaxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minValue + step)
    setMaxValue(value)
  }

  const percent = (value: number) => ((value - min) / (max - min)) * 100


  const left = percent(minValue)
  const right = 100 - percent(maxValue)

  return (
    <div className="price-range-wrapper w-full">
      <div className="price-range" role="group" aria-labelledby="price-range-label">
        <label id="price-range-label" className="sr-only">
          Price range
        </label>

        <div className="slider-container bg-primaryCream">
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={minValue}
            onChange={handleMinChange}
            className="thumb thumb--left"
          />
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={maxValue}
            onChange={handleMaxChange}
            className="thumb thumb--right"
          />

          <div
            className="slider-track"
            style={{ '--left': `${left}%`, '--right': `${right}%` } as React.CSSProperties}
          />
        </div>

        <div className="values font-calibre-regular text-[18px] text-primaryText">
          <span>£ {minValue}</span>
          <span>£ {maxValue}</span>
        </div>
      </div>
    </div>
  )
}

export default PriceRange
