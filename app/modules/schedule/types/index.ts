export type ScheduleStepStatus = 'open' | 'upcoming'

export interface ScheduleStep {
  number: number
  title: string
  description: string
  status: ScheduleStepStatus
  statusLabel: string
}
