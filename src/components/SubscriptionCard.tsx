'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useStripeCheckout } from '@/hooks/useStripeCheckout'

interface Subscription {
  id: string
  status: string
  currentPeriodEnd: string
  stripeSubscriptionId: string
}

export default function SubscriptionCard() {
  const { data: session } = useSession()
  const { createCheckoutSession, isLoading } = useStripeCheckout()
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (session?.user?.id) {
      fetchSubscription()
    }
  }, [session])

  const fetchSubscription = async () => {
    try {
      const response = await fetch('/api/stripe/subscription')
      const data = await response.json()
      setSubscription(data.subscription)
    } catch (error) {
      console.error('Error fetching subscription:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpgrade = async () => {
    try {
      await createCheckoutSession('price_1234567890')
    } catch (error) {
      console.error('Error creating checkout session:', error)
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-6 bg-gray-200 rounded w-1/2 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
      </div>
    )
  }

  const isActive = subscription?.status === 'active'
  const isTrialing = subscription?.status === 'trialing'

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Subscription Status
      </h3>
      
      {subscription ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-500">Status</span>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
              isActive || isTrialing 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {subscription.status}
            </span>
          </div>
          
          {subscription.currentPeriodEnd && (
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500">
                {isActive ? 'Next billing date' : 'Expires on'}
              </span>
              <span className="text-sm text-gray-900">
                {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
              </span>
            </div>
          )}
          
          {!isActive && (
            <button
              onClick={handleUpgrade}
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Processing...' : 'Upgrade to Pro'}
            </button>
          )}
        </div>
      ) : (
        <div className="text-center">
          <p className="text-gray-500 mb-4">No active subscription</p>
          <button
            onClick={handleUpgrade}
            disabled={isLoading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Processing...' : 'Start Free Trial'}
          </button>
        </div>
      )}
    </div>
  )
}


