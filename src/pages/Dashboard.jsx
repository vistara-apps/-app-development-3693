import React, { useState } from 'react'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs'
import { NotificationBanner } from '../components/ui/NotificationBanner'
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  AlertTriangle,
  Activity,
  Calendar
} from 'lucide-react'
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { format, subDays } from 'date-fns'

// Mock data
const mockSubscription = {
  subscriptionId: 'sub_1234567890',
  planName: 'Pro Plan',
  basePrice: 29,
  tokenAllowance: 10000,
  overageRate: 0.01,
  usageConsumed: 7500,
  currentPeriodStart: subDays(new Date(), 15),
  currentPeriodEnd: subDays(new Date(), -15),
  status: 'active'
}

const usageData = [
  { date: '2024-01-01', tokens: 1200 },
  { date: '2024-01-02', tokens: 1800 },
  { date: '2024-01-03', tokens: 2100 },
  { date: '2024-01-04', tokens: 1900 },
  { date: '2024-01-05', tokens: 2500 },
  { date: '2024-01-06', tokens: 3200 },
  { date: '2024-01-07', tokens: 2800 }
]

const revenueData = [
  { month: 'Jan', revenue: 2400 },
  { month: 'Feb', revenue: 2100 },
  { month: 'Mar', revenue: 2800 },
  { month: 'Apr', revenue: 3200 },
  { month: 'May', revenue: 2900 },
  { month: 'Jun', revenue: 3500 }
]

const planDistribution = [
  { name: 'Free', value: 45, color: '#8884d8' },
  { name: 'Pro', value: 35, color: '#82ca9d' },
  { name: 'Business', value: 20, color: '#ffc658' }
]

export const Dashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('7d')
  
  const usagePercentage = (mockSubscription.usageConsumed / mockSubscription.tokenAllowance) * 100
  const remainingTokens = mockSubscription.tokenAllowance - mockSubscription.usageConsumed
  const isNearLimit = usagePercentage > 80

  const stats = [
    {
      title: 'Total Revenue',
      value: '$12,450',
      change: '+12%',
      icon: DollarSign,
      positive: true
    },
    {
      title: 'Active Subscriptions',
      value: '147',
      change: '+8%',
      icon: Users,
      positive: true
    },
    {
      title: 'Usage Rate',
      value: `${usagePercentage.toFixed(1)}%`,
      change: '+15%',
      icon: Activity,
      positive: false
    },
    {
      title: 'Monthly Growth',
      value: '24%',
      change: '+3%',
      icon: TrendingUp,
      positive: true
    }
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-1">
            Monitor your subscription performance and usage
          </p>
        </div>
        
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Last 30 days
          </Button>
          <Button size="sm">Export Report</Button>
        </div>
      </div>

      {/* Usage Alert */}
      {isNearLimit && (
        <NotificationBanner
          type="warning"
          message={`You've used ${usagePercentage.toFixed(1)}% of your token allowance. Consider upgrading your plan.`}
        />
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} variant="summary">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-secondary">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-text-primary mt-1">
                    {stat.value}
                  </p>
                  <p className={`text-sm mt-1 ${
                    stat.positive ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Current Subscription Overview */}
      <Card variant="billing">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-lg font-semibold text-text-primary">
              Current Subscription
            </h3>
            <p className="text-text-secondary">
              {mockSubscription.planName} - ${mockSubscription.basePrice}/month
            </p>
          </div>
          <span className="px-3 py-1 bg-accent text-white text-sm rounded-full">
            {mockSubscription.status}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm font-medium text-text-secondary mb-2">
              Token Usage
            </p>
            <div className="bg-gray-100 rounded-full h-3 mb-2">
              <div 
                className={`h-3 rounded-full transition-all ${
                  isNearLimit ? 'bg-red-500' : 'bg-accent'
                }`}
                style={{ width: `${Math.min(usagePercentage, 100)}%` }}
              />
            </div>
            <p className="text-sm text-text-secondary">
              {mockSubscription.usageConsumed.toLocaleString()} / {mockSubscription.tokenAllowance.toLocaleString()} tokens
            </p>
          </div>

          <div>
            <p className="text-sm font-medium text-text-secondary mb-2">
              Remaining Tokens
            </p>
            <p className="text-2xl font-bold text-text-primary">
              {remainingTokens.toLocaleString()}
            </p>
            <p className="text-sm text-text-secondary">
              {Math.ceil(remainingTokens / (mockSubscription.usageConsumed / 15))} days remaining
            </p>
          </div>

          <div>
            <p className="text-sm font-medium text-text-secondary mb-2">
              Overage Rate
            </p>
            <p className="text-2xl font-bold text-text-primary">
              ${mockSubscription.overageRate}/token
            </p>
            <p className="text-sm text-text-secondary">
              Applied after limit exceeded
            </p>
          </div>
        </div>
      </Card>

      {/* Charts Section */}
      <Tabs defaultValue="usage">
        <TabsList>
          <TabsTrigger value="usage">Usage Analytics</TabsTrigger>
          <TabsTrigger value="revenue">Revenue Trends</TabsTrigger>
          <TabsTrigger value="plans">Plan Distribution</TabsTrigger>
        </TabsList>

        <TabsContent value="usage">
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">Token Usage Over Time</h3>
              <div className="flex space-x-2">
                {['7d', '30d', '90d'].map(period => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    className={`px-3 py-1 text-sm rounded-md ${
                      selectedPeriod === period
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>
            
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value) => format(new Date(value), 'MMM dd')}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(value) => format(new Date(value), 'MMM dd, yyyy')}
                  formatter={(value) => [`${value} tokens`, 'Usage']}
                />
                <Area 
                  type="monotone" 
                  dataKey="tokens" 
                  stroke="#6366f1" 
                  fill="#6366f1" 
                  fillOpacity={0.1}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="revenue">
          <Card>
            <h3 className="text-lg font-semibold mb-6">Monthly Revenue</h3>
            
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="plans">
          <Card>
            <h3 className="text-lg font-semibold mb-6">Subscription Plan Distribution</h3>
            
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={planDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {planDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, 'Subscribers']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex justify-center space-x-6 mt-4">
              {planDistribution.map((plan, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: plan.color }}
                  />
                  <span className="text-sm text-text-secondary">
                    {plan.name} ({plan.value}%)
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}