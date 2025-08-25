import React from 'react'
import { AlertCircle, X } from 'lucide-react'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'

interface ErrorMessageProps {
  message: string
  onClose?: () => void
  className?: string
}

export function ErrorMessage({ message, onClose, className }: ErrorMessageProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive',
        className
      )}
    >
      <AlertCircle className="h-5 w-5 flex-shrink-0" />
      <p className="flex-1 text-sm font-medium">{message}</p>
      {onClose && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="h-6 w-6 flex-shrink-0 text-destructive hover:bg-destructive/20"
        >
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  )
}
