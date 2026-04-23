// Storybook stories for Spinner component
// Note: This requires Storybook dependencies to be installed
import { Spinner } from './Spinner'

export default {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['mini', 'default', 'large'],
      description: 'Size of the spinner',
    },
    color: {
      control: 'select',
      options: ['default', 'success', 'warning', 'error'],
      description: 'Color variant of the spinner',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
    },
  },
}

// Default story
export const Default = {
  args: {},
}

// Size variants
export const Mini = {
  args: {
    size: 'mini',
  },
}

export const Large = {
  args: {
    size: 'large',
  },
}

// Color variants
export const Success = {
  args: {
    color: 'success',
  },
}

export const Warning = {
  args: {
    color: 'warning',
  },
}

export const Error = {
  args: {
    color: 'error',
  },
}

// Custom size
export const CustomSize = {
  args: {
    className: 'w-12 h-12',
  },
}

// Combined variants
export const LargeError = {
  args: {
    size: 'large',
    color: 'error',
  },
}

export const MiniSuccess = {
  args: {
    size: 'mini',
    color: 'success',
  },
}

// Playground story for interactive testing
export const Playground = {
  args: {
    size: 'default',
    color: 'default',
    className: '',
  },
}
