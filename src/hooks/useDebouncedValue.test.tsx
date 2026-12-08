import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useDebouncedValue } from './useDebouncedValue'
import { act, render, screen } from '@testing-library/react'

const TestComponent = ({ value, delay }: { value: string; delay: number }) => {
  const debouncedValue = useDebouncedValue(value, delay)
  return <span data-testid="debounced">{debouncedValue}</span>
}

describe('useDebouncedValue', () => {
  beforeEach(() => { vi.useFakeTimers() })
  afterEach(() => { vi.useRealTimers() })

  it('returns the initial value immediately', () => {
    render(<TestComponent value="initial" delay={300} />)

    expect(screen.getByTestId('debounced')).toHaveTextContent('initial')
  })

  it('only updates after the delay has passed', () => {
    const { rerender } = render(<TestComponent value="first" delay={300}/>)

    rerender(<TestComponent value="second" delay={300}/>)

    act(() => { vi.advanceTimersByTime(299) })
    expect(screen.getByTestId('debounced')).toHaveTextContent('first')

    act(() => { vi.advanceTimersByTime(1) })
    expect(screen.getByTestId('debounced')).toHaveTextContent('second')
  })

  it('only updates latest value when values change rapidly', () => {
    const { rerender } = render(<TestComponent value="first" delay={300}/>)

    rerender(<TestComponent value="second" delay={300}/>)
    act(() => { vi.advanceTimersByTime(200) })
    rerender(<TestComponent value="third" delay={300}/>)

    act(() => { vi.advanceTimersByTime(299) })
    expect(screen.getByTestId('debounced')).toHaveTextContent('first')

    act(() => { vi.advanceTimersByTime(1) })
    expect(screen.getByTestId('debounced')).toHaveTextContent('third')
  })

  it('resets timer when delay value changes', () => {
    const { rerender } = render(<TestComponent value="first" delay={300}/>)

    rerender(<TestComponent value="second" delay={300}/>)
    act(() => { vi.advanceTimersByTime(200) })
    rerender(<TestComponent value="third" delay={500}/>)

    act(() => { vi.advanceTimersByTime(499) })
    expect(screen.getByTestId('debounced')).toHaveTextContent('first')

    act(() => { vi.advanceTimersByTime(1) })
    expect(screen.getByTestId('debounced')).toHaveTextContent('third')
  })

  it('it clears pending timer after unmount', () => {
    const { unmount } = render(<TestComponent value="first" delay={300}/>)
    expect(vi.getTimerCount()).toBe(1)

    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
