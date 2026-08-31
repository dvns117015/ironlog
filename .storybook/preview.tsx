import type { Preview } from '@storybook/react-vite'
import React from 'react'
import '../src/index.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'ironlog-dark',
      values: [{ name: 'ironlog-dark', value: '#121214' }],
    },
    layout: 'centered',

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
  decorators: [
    (Story) =>
      React.createElement(
        'div',
        { className: 'dark', style: { background: '#121214', padding: '24px', minWidth: '320px' } },
        React.createElement(Story),
      ),
  ],
};

export default preview;