import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatCard } from './StatCard'

const meta: Meta<typeof StatCard> = {
  title: 'Dashboard/StatCard',
  component: StatCard,
}
export default meta
type Story = StoryObj<typeof StatCard>

export const Plain: Story = { args: { label: 'Buổi tuần này', value: '3' } }
export const TrendUp: Story = {
  args: { label: 'Volume tuần này', value: '3.600 kg', sub: '+12% so với tuần trước', trend: 'up' },
}
export const TrendDown: Story = {
  args: { label: 'Volume tuần này', value: '1.800 kg', sub: '-20% so với tuần trước', trend: 'down' },
}
