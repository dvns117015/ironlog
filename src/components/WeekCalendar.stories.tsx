import type { Meta, StoryObj } from '@storybook/react-vite'
import { WeekCalendar } from './WeekCalendar'
import { addDays, todayISO } from '../lib/dates'

const meta: Meta<typeof WeekCalendar> = {
  title: 'Dashboard/WeekCalendar',
  component: WeekCalendar,
}
export default meta
type Story = StoryObj<typeof WeekCalendar>

const today = todayISO()

export const Empty: Story = {
  args: { trainedDates: new Set(), restDates: new Set() },
}

export const MixedWeek: Story = {
  args: {
    trainedDates: new Set([addDays(today, -3), addDays(today, -1), today]),
    restDates: new Set([addDays(today, -2)]),
    onToggleRest: (iso: string) => alert(`toggle rest day: ${iso}`),
  },
}
