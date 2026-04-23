import React from 'react'
import { cn } from '../utils/cn'

export type SpinnerSize = 'mini' | 'default' | 'large'
export type SpinnerColor = 'default' | 'success' | 'warning' | 'error'

interface SpinnerProps {
  size?: SpinnerSize
  color?: SpinnerColor
  className?: string | null | undefined
}

const sizeClasses: Record<SpinnerSize, string> = {
  mini: 'w-4 h-4',
  default: 'w-6 h-6',
  large: 'w-8 h-8',
}

const colorClasses: Record<SpinnerColor, string> = {
  default: 'text-blue-600',
  success: 'text-green-600',
  warning: 'text-yellow-600',
  error: 'text-red-600',
}

export const Spinner: React.FC<SpinnerProps> = ({ 
  size = 'default', 
  color = 'default', 
  className 
}) => {
  const essentialClasses = ['animate-spin', sizeClasses[size], colorClasses[color]]
  const finalClassName = cn(...essentialClasses, className)
  
  return (
    <div 
      className={finalClassName}
      role="status"
      aria-label="Loading"
      aria-live="polite"
      aria-busy="true"
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  )
}
