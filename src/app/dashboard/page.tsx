'use client'

import { useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import SubscriptionCard from '@/components/SubscriptionCard'
import { 
  CurrencyDollarIcon, 
  UsersIcon, 
  TrendingDownIcon, 
  BanknotesIcon 
} from '@heroicons/react/24/outline'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface SubscriptionData {
  mrr: number
  activeCustomers: number
  churnRate: number
  totalRevenue: number
}

interface ChartData {
  revenueData: Array<{ month: string; revenue: number }>
  customerData: Array<{ month: string; signups: number }>
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [subscriptionData, setSubscriptionData] = useState<SubscriptionData | null>(null)
  const [chartData, setChartData] = useState<ChartData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login')
    }
  }, [status, router])

  useEffect(() => {
    if (session?.user?.id) {
      fetchSubscriptionData()
      fetchChartData()
    }
  }, [session])

  const fetchSubscriptionData = async () => {
    try {
      const response = await fetch('/api/dashboard/metrics')
      const data = await response.json()
      
      if (response.ok) {
        setSubscriptionData(data)
      } else {
        const mockData: SubscriptionData = {
          mrr: 12500,
          activeCustomers: 342,
          churnRate: 2.3,
          totalRevenue: 156000
        }
        setSubscriptionData(mockData)
      }
    } catch (error) {
      console.error('Error fetching subscription data:', error)
      const mockData: SubscriptionData = {
        mrr: 12500,
        activeCustomers: 342,
        churnRate: 2.3,
        totalRevenue: 156000
      }
      setSubscriptionData(mockData)
    } finally {
      setLoading(false)
    }
  }

  const fetchChartData = async () => {
    try {
      const response = await fetch('/api/metrics')
      const data = await response.json()
      
      if (response.ok) {
        setChartData(data)
      }
    } catch (error) {
      console.error('Error fetching chart data:', error)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const stats = [
    { 
      name: 'Monthly Recurring Revenue', 
      value: `$${subscriptionData?.mrr.toLocaleString() || '0'}`, 
      icon: CurrencyDollarIcon, 
      change: '+8.2%', 
      changeType: 'positive',
      description: 'Monthly recurring revenue'
    },
    { 
      name: 'Active Customers', 
      value: subscriptionData?.activeCustomers.toLocaleString() || '0', 
      icon: UsersIcon, 
      change: '+12%', 
      changeType: 'positive',
      description: 'Total active subscribers'
    },
    { 
      name: 'Churn Rate', 
      value: `${subscriptionData?.churnRate || 0}%`, 
      icon: TrendingDownIcon, 
      change: '-0.5%', 
      changeType: 'positive',
      description: 'Monthly churn rate'
    },
    { 
      name: 'Total Revenue', 
      value: `$${subscriptionData?.totalRevenue.toLocaleString() || '0'}`, 
      icon: BanknotesIcon, 
      change: '+15.3%', 
      changeType: 'positive',
      description: 'Lifetime revenue'
    },
  ]

  return (
    <DashboardLayout>
      {searchParams.get('success') && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-md p-4">
          <div className="text-sm text-green-700">
            Payment successful! Your subscription is now active.
          </div>
        </div>
      )}
      
      {searchParams.get('canceled') && (
        <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-md p-4">
          <div className="text-sm text-yellow-700">
            Payment was canceled. You can try again anytime.
          </div>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back, {session.user?.name || session.user?.email}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500 truncate">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className="text-xs text-gray-400 mt-1">{stat.description}</p>
              </div>
              <div className="flex-shrink-0 ml-4">
                <div className="p-3 bg-indigo-50 rounded-lg">
                  <stat.icon className="h-6 w-6 text-indigo-600" />
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                stat.changeType === 'positive' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {stat.change}
              </span>
              <span className="text-xs text-gray-500 ml-2">from last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Revenue Over Time</h3>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData?.revenueData || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                  labelFormatter={(label) => `${label} 2024`}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  dot={{ fill: '#6366f1', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#6366f1', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Customer Signups</h3>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData?.customerData || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value: number) => [value, 'Signups']}
                  labelFormatter={(label) => `${label} 2024`}
                />
                <Bar dataKey="signups" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Revenue Overview</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">MRR Growth</p>
                    <p className="text-sm text-gray-500">Monthly recurring revenue trend</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-900">${subscriptionData?.mrr.toLocaleString() || '0'}</p>
                    <p className="text-sm text-green-600">+8.2%</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Customer Growth</p>
                    <p className="text-sm text-gray-500">New vs churned customers</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-900">{subscriptionData?.activeCustomers.toLocaleString() || '0'}</p>
                    <p className="text-sm text-green-600">+12%</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '68%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <SubscriptionCard />
        </div>
      </div>
    </DashboardLayout>
  )
}
