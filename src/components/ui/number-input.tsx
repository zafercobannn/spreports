import { useEffect, useState, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import { parseLocaleNumber as parseValue } from '@/utils/parse-number'

interface NumberInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> {
  value: number
  onValueChange: (value: number) => void
  emptyValue?: number
}

const displayFormatter = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 10,
})

function formatValue(value: number): string {
  if (!Number.isFinite(value)) return ''
  return displayFormatter.format(value)
}

// Odaktayken binlik ayırıcısız gösterilir; "1.234" gibi bir taslak ondalık sanılmasın.
const editFormatter = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 10,
  useGrouping: false,
})

function formatEditableValue(value: number): string {
  if (!Number.isFinite(value)) return ''
  return editFormatter.format(value)
}

export function NumberInput({
  className,
  value,
  onValueChange,
  emptyValue = 0,
  onFocus,
  onBlur,
  ...props
}: NumberInputProps) {
  const [draft, setDraft] = useState(() => formatValue(value))
  const [isFocused, setIsFocused] = useState(false)

  useEffect(() => {
    if (!isFocused) {
      setDraft(formatValue(value))
    }
  }, [isFocused, value])

  return (
    <input
      {...props}
      type="text"
      inputMode="decimal"
      value={draft}
      className={cn(className)}
      onFocus={(event) => {
        setIsFocused(true)
        setDraft(formatEditableValue(value))
        onFocus?.(event)
      }}
      onBlur={(event) => {
        setIsFocused(false)

        const parsed = parseValue(draft)
        if (parsed === null) {
          onValueChange(emptyValue)
          setDraft(formatValue(emptyValue))
        } else {
          if (parsed !== value) {
            onValueChange(parsed)
          }
          setDraft(formatValue(parsed))
        }

        onBlur?.(event)
      }}
      onChange={(event) => {
        const nextDraft = event.target.value
        setDraft(nextDraft)

        const parsed = parseValue(nextDraft)
        if (parsed !== null) {
          onValueChange(parsed)
        }
      }}
    />
  )
}
