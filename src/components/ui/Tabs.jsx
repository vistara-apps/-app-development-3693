import React, { useState } from 'react'
import { clsx } from 'clsx'

export const Tabs = ({ defaultValue, children, className }) => {
  const [activeTab, setActiveTab] = useState(defaultValue)

  return (
    <div className={clsx('space-y-4', className)}>
      {React.Children.map(children, child =>
        React.cloneElement(child, { activeTab, setActiveTab })
      )}
    </div>
  )
}

export const TabsList = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
      {React.Children.map(children, child =>
        React.cloneElement(child, { activeTab, setActiveTab })
      )}
    </div>
  )
}

export const TabsTrigger = ({ value, children, activeTab, setActiveTab }) => {
  const isActive = activeTab === value

  return (
    <button
      onClick={() => setActiveTab(value)}
      className={clsx(
        'px-3 py-2 text-sm font-medium rounded-md transition-colors',
        isActive
          ? 'bg-surface shadow-sm text-text-primary'
          : 'text-text-secondary hover:text-text-primary'
      )}
    >
      {children}
    </button>
  )
}

export const TabsContent = ({ value, children, activeTab }) => {
  if (activeTab !== value) return null

  return (
    <div className="animate-fade-in">
      {children}
    </div>
  )
}