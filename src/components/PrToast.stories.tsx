import type { Meta, StoryObj } from '@storybook/react-vite'
import { PrToast } from './PrToast'

const meta: Meta<typeof PrToast> = {
  title: 'Workout/PrToast',
  component: PrToast,
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj<typeof PrToast>

export const NewRecord: Story = {
  args: {
    event: { name: 'Squat tạ đòn', kg: 37.5, reps: 10 },
    onClose: () => alert('closed'),
  },
}
