import { describe, expect, it } from 'vitest'
import { useScheduleSteps } from './useScheduleSteps'

describe('useScheduleSteps', () => {
  it('lists the four steps in order, with only the waitlist open', () => {
    const { steps } = useScheduleSteps()
    expect(steps.map((s) => s.number)).toEqual([1, 2, 3, 4])
    expect(steps.map((s) => s.title)).toEqual([
      'Lista de interesse', 'Chamada de trabalhos', 'Grade publicada', 'Ingressos',
    ])
    expect(steps.filter((s) => s.status === 'open').map((s) => s.number)).toEqual([1])
  })
})
