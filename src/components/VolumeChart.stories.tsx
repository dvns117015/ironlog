import type { Meta, StoryObj } from '@storybook/react-vite'
import { VolumeChart } from './VolumeChart'

const meta: Meta<typeof VolumeChart> = {
  title: 'Dashboard/VolumeChart',
  component: VolumeChart,
}
export default meta
type Story = StoryObj<typeof VolumeChart>

export const Empty: Story = {
  args: { data: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ week: `T${n}`, volume: 0 })) },
}

export const WithData: Story = {
  args: {
    data: [
      { week: 'T30', volume: 1800 },
      { week: 'T31', volume: 2400 },
      { week: 'T32', volume: 0 },
      { week: 'T33', volume: 3200 },
      { week: 'T34', volume: 2900 },
      { week: 'T35', volume: 4100 },
      { week: 'T36', volume: 3600 },
    ],
  },
}
