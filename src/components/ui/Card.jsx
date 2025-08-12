import React from 'react'
import { clsx } from 'clsx'

export const Card = ({ children, variant = 'default', className, ...props }) => {
  const variants = {
    default: 'card',
    summary: 'card bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20',
    feature: 'card hover:shadow-lg transition-shadow cursor-pointer',
    billing: 'card border-accent/30 bg-accent/5'
  }

  return (
    <div className={clsx(variants[variant], className)} {...props}>
      {children}
    </div>
  )
}