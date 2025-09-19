import React from 'react'

const statusConfig = {
  success: {
    label: 'Success',
    className: 'bg-green-100 text-green-800',
    variant: 'live'
  },
  failed: {
    label: 'Failed',
    className: 'bg-red-100 text-red-800',
    variant: 'error'
  },
  deploying: {
    label: 'Deploying',
    className: 'bg-blue-100 text-blue-800',
    variant: 'deploying'
  },
  rolling_back: {
    label: 'Rolling Back',
    className: 'bg-orange-100 text-orange-800',
    variant: 'rollback'
  },
  cancelled: {
    label: 'Cancelled',
    className: 'bg-gray-100 text-gray-800',
    variant: 'error'
  }
}

export default function StatusBadge({ status, variant }) {
  const config = statusConfig[status] || statusConfig.cancelled
  const displayVariant = variant || config.variant

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
      {displayVariant === 'deploying' && (
        <span className="w-2 h-2 bg-current rounded-full mr-1.5 animate-pulse-dot"></span>
      )}
      {config.label}
    </span>
  )
}