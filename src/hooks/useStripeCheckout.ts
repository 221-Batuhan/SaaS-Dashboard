import { useState } from 'react'
import { useSession } from 'next-auth/react'

export function useStripeCheckout() {
  const [isLoading, setIsLoading] = useState(false)
  const { data: session } = useSession()

  const createCheckoutSession = async (priceId: string) => {
    if (!session?.user?.id) {
      throw new Error('User not authenticated')
    }

    setIsLoading(true)

    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ priceId }),
      })

      const { sessionId, error } = await response.json()

      if (error) {
        throw new Error(error)
      }

      const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
      
      if (stripe) {
        const { error } = await stripe.redirectToCheckout({ sessionId })
        if (error) {
          throw error
        }
      }
    } catch (error) {
      console.error('Checkout error:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return {
    createCheckoutSession,
    isLoading,
  }
}

async function loadStripe(publishableKey: string) {
  if (typeof window === 'undefined') return null
  
  const { loadStripe } = await import('@stripe/stripe-js')
  return loadStripe(publishableKey)
}


