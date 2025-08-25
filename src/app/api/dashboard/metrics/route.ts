import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const subscriptions = await prisma.subscription.findMany({
      where: {
        status: 'active'
      }
    })

    const totalSubscriptions = subscriptions.length
    const activeSubscriptions = subscriptions.filter(sub => sub.status === 'active').length
    const canceledSubscriptions = subscriptions.filter(sub => sub.status === 'canceled').length

    const mrr = totalSubscriptions * 29.99
    const totalRevenue = mrr * 12
    const churnRate = totalSubscriptions > 0 ? (canceledSubscriptions / totalSubscriptions) * 100 : 0

    const metrics = {
      mrr: Math.round(mrr),
      activeCustomers: activeSubscriptions,
      churnRate: Math.round(churnRate * 10) / 10,
      totalRevenue: Math.round(totalRevenue),
      totalSubscriptions,
      canceledSubscriptions
    }

    return NextResponse.json(metrics)
  } catch (error) {
    console.error('Metrics fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}


