import React, { useState } from 'react'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs'
import { useNotification } from '../contexts/NotificationContext'
import { useAuth } from '../hooks/useAuth'
import { 
  User, 
  CreditCard, 
  Bell, 
  Key, 
  Webhook,
  Save,
  Eye,
  EyeOff
} from 'lucide-react'

export const Settings = () => {
  const { user } = useAuth()
  const { addNotification } = useNotification()
  
  const [profile, setProfile] = useState({
    email: user?.email || '',
    firstName: '',
    lastName: '',
    company: ''
  })
  
  const [notifications, setNotifications] = useState({
    usageAlerts: true,
    overageWarnings: true,
    billingUpdates: true,
    systemUpdates: false
  })
  
  const [apiKeys, setApiKeys] = useState({
    stripePublishableKey: 'pk_test_...',
    stripeSecretKey: 'sk_test_...',
    stripeWebhookSecret: 'whsec_...'
  })
  
  const [showSecretKey, setShowSecretKey] = useState(false)
  const [showWebhookSecret, setShowWebhookSecret] = useState(false)

  const handleSaveProfile = () => {
    addNotification({
      type: 'success',
      message: 'Profile updated successfully!'
    })
  }

  const handleSaveNotifications = () => {
    addNotification({
      type: 'success',
      message: 'Notification preferences updated!'
    })
  }

  const handleSaveApiKeys = () => {
    addNotification({
      type: 'success',
      message: 'API keys updated successfully!'
    })
  }

  const handleTestWebhook = () => {
    addNotification({
      type: 'info',
      message: 'Webhook test initiated. Check your endpoint logs.'
    })
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-1">
          Manage your account and integration settings
        </p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">
            <User className="w-4 h-4 mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="billing">
            <CreditCard className="w-4 h-4 mr-2" />
            Billing
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="api">
            <Key className="w-4 h-4 mr-2" />
            API Keys
          </TabsTrigger>
          <TabsTrigger value="webhooks">
            <Webhook className="w-4 h-4 mr-2" />
            Webhooks
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <h3 className="text-lg font-semibold mb-6">Profile Information</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  value={profile.firstName}
                  onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                  placeholder="Enter your first name"
                />
                
                <Input
                  label="Last Name"
                  value={profile.lastName}
                  onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                  placeholder="Enter your last name"
                />
              </div>
              
              <Input
                label="Email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                placeholder="Enter your email"
              />
              
              <Input
                label="Company"
                value={profile.company}
                onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                placeholder="Enter your company name"
              />
              
              <Button onClick={handleSaveProfile}>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="billing">
          <div className="space-y-6">
            <Card>
              <h3 className="text-lg font-semibold mb-4">Current Plan</h3>
              
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium text-text-primary">Pro Plan</h4>
                    <p className="text-text-secondary text-sm">$29/month</p>
                    <p className="text-text-secondary text-sm mt-1">
                      Next billing: January 15, 2024
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Change Plan
                  </Button>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
              
              <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-primary text-white px-2 py-1 rounded text-xs font-medium">
                    VISA
                  </div>
                  <span className="text-sm">•••• •••• •••• 4242</span>
                  <span className="text-sm text-text-secondary">Expires 12/26</span>
                </div>
                <Button variant="outline" size="sm">
                  Update
                </Button>
              </div>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold mb-4">Billing History</h3>
              
              <div className="space-y-3">
                {[
                  { date: 'Jan 1, 2024', amount: '$29.00', status: 'Paid' },
                  { date: 'Dec 1, 2023', amount: '$29.00', status: 'Paid' },
                  { date: 'Nov 1, 2023', amount: '$29.00', status: 'Paid' }
                ].map((invoice, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                    <div>
                      <p className="text-sm font-medium">{invoice.date}</p>
                      <p className="text-sm text-text-secondary">Pro Plan</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{invoice.amount}</p>
                      <p className="text-sm text-green-600">{invoice.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <h3 className="text-lg font-semibold mb-6">Notification Preferences</h3>
            
            <div className="space-y-4">
              {[
                { key: 'usageAlerts', label: 'Usage Alerts', description: 'Get notified when approaching token limits' },
                { key: 'overageWarnings', label: 'Overage Warnings', description: 'Receive alerts before overage charges' },
                { key: 'billingUpdates', label: 'Billing Updates', description: 'Updates about invoices and payments' },
                { key: 'systemUpdates', label: 'System Updates', description: 'Product updates and announcements' }
              ].map((notification) => (
                <div key={notification.key} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div>
                    <p className="font-medium text-text-primary">{notification.label}</p>
                    <p className="text-sm text-text-secondary">{notification.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications[notification.key]}
                      onChange={(e) => setNotifications({
                        ...notifications,
                        [notification.key]: e.target.checked
                      })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              ))}
              
              <Button onClick={handleSaveNotifications} className="mt-6">
                <Save className="w-4 h-4 mr-2" />
                Save Preferences
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="api">
          <Card>
            <h3 className="text-lg font-semibold mb-6">Stripe API Configuration</h3>
            
            <div className="space-y-4">
              <Input
                label="Stripe Publishable Key"
                value={apiKeys.stripePublishableKey}
                onChange={(e) => setApiKeys({ ...apiKeys, stripePublishableKey: e.target.value })}
                placeholder="pk_test_..."
              />
              
              <div className="relative">
                <Input
                  label="Stripe Secret Key"
                  type={showSecretKey ? 'text' : 'password'}
                  value={apiKeys.stripeSecretKey}
                  onChange={(e) => setApiKeys({ ...apiKeys, stripeSecretKey: e.target.value })}
                  placeholder="sk_test_..."
                />
                <button
                  type="button"
                  onClick={() => setShowSecretKey(!showSecretKey)}
                  className="absolute right-3 top-8 text-text-secondary hover:text-text-primary"
                >
                  {showSecretKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              
              <div className="relative">
                <Input
                  label="Webhook Signing Secret"
                  type={showWebhookSecret ? 'text' : 'password'}
                  value={apiKeys.stripeWebhookSecret}
                  onChange={(e) => setApiKeys({ ...apiKeys, stripeWebhookSecret: e.target.value })}
                  placeholder="whsec_..."
                />
                <button
                  type="button"
                  onClick={() => setShowWebhookSecret(!showWebhookSecret)}
                  className="absolute right-3 top-8 text-text-secondary hover:text-text-primary"
                >
                  {showWebhookSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Setup Instructions</h4>
                <ol className="text-sm text-blue-800 space-y-1">
                  <li>1. Create a Stripe account and get your API keys</li>
                  <li>2. Add your webhook endpoint: https://yourapp.com/api/webhooks/stripe</li>
                  <li>3. Enable these events: customer.subscription.updated, invoice.payment_succeeded</li>
                </ol>
              </div>
              
              <Button onClick={handleSaveApiKeys}>
                <Save className="w-4 h-4 mr-2" />
                Save API Keys
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="webhooks">
          <Card>
            <h3 className="text-lg font-semibold mb-6">Webhook Configuration</h3>
            
            <div className="space-y-6">
              <div>
                <label className="label mb-2">Webhook Endpoint URL</label>
                <div className="flex space-x-2">
                  <Input
                    value="https://yourapp.com/api/webhooks/stripe"
                    readOnly
                    className="flex-1"
                  />
                  <Button variant="outline" onClick={handleTestWebhook}>
                    Test
                  </Button>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-text-primary mb-3">Recent Webhook Events</h4>
                <div className="space-y-2">
                  {[
                    { event: 'customer.subscription.updated', status: 'Success', time: '2 minutes ago' },
                    { event: 'invoice.payment_succeeded', status: 'Success', time: '5 minutes ago' },
                    { event: 'customer.subscription.created', status: 'Success', time: '1 hour ago' }
                  ].map((webhook, index) => (
                    <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-md">
                      <div>
                        <p className="text-sm font-medium">{webhook.event}</p>
                        <p className="text-xs text-text-secondary">{webhook.time}</p>
                      </div>
                      <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">
                        {webhook.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}