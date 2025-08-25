import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const revenueData = [
      { month: 'Jan', revenue: 12000 },
      { month: 'Feb', revenue: 13500 },
      { month: 'Mar', revenue: 14200 },
      { month: 'Apr', revenue: 15800 },
      { month: 'May', revenue: 16500 },
      { month: 'Jun', revenue: 17800 },
      { month: 'Jul', revenue: 18200 },
      { month: 'Aug', revenue: 19500 },
      { month: 'Sep', revenue: 20100 },
      { month: 'Oct', revenue: 21800 },
      { month: 'Nov', revenue: 22500 },
      { month: 'Dec', revenue: 23400 }
    ]

    const customerData = [
      { month: 'Jan', signups: 45 },
      { month: 'Feb', signups: 52 },
      { month: 'Mar', signups: 48 },
      { month: 'Apr', signups: 61 },
      { month: 'May', signups: 58 },
      { month: 'Jun', signups: 67 },
      { month: 'Jul', signups: 72 },
      { month: 'Aug', signups: 78 },
      { month: 'Sep', signups: 85 },
      { month: 'Oct', signups: 92 },
      { month: 'Nov', signups: 88 },
      { month: 'Dec', signups: 95 }
    ]

    return NextResponse.json({
      revenueData,
      customerData
    })
  } catch (error) {
    console.error('Metrics fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}


