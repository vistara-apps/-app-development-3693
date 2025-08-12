import React, { useState } from 'react'
import { useStripe } from '@stripe/react-stripe-js'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { Input } from '../components/ui/Input'
import { useNotification } from '../contexts/NotificationContext'
import { Check, Star, Zap, Shield, Plus, Edit, Trash2 } from 'lucide-react'

const mockPlans = [
  {
    planId: 'plan_free',
    name: 'Free',
    basePrice: 0,
    tokenAllowance: 1000,
    overageRate: 0.02,
    overageMarginPercent: 20,
    usageCap: 2000,
    features: [
      '1,000 tokens/month',
      'Basic usage tracking',
      'Email support',
      '2x overage limit'
    ],
    popular: false
  },
  {
    planId: 'plan_pro',
    name: 'Pro',
    basePrice: 29,
    tokenAllowance: 10000,
    overageRate: 0.01,
    overageMarginPercent: 15,
    usageCap: 20000,
    features: [
      '10,000 tokens/month',
      'Advanced analytics',
      'Priority support',
      '2x overage limit',
      'Custom alerts'
    ],
    popular: true
  },
  {
    planId: 'plan_business',
    name: 'Business',
    basePrice: 79,
    tokenAllowance: 50000,
    overageRate: 0.008,
    overageMarginPercent: 10,
    usageCap: 100000,
    features: [
      '50,000 tokens/month',
      'Real-time monitoring',
      'Dedicated support',
      '2x overage limit',
      'Custom integrations',
      'White-label options'
    ],
    popular: false
  }
]

export const Plans = () => {
  const [plans, setPlans] = useState(mockPlans)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editingPlan, setEditingPlan] = useState(null)
  const [newPlan, setNewPlan] = useState({
    name: '',
    basePrice: '',
    tokenAllowance: '',
    overageRate: '',
    overageMarginPercent: '',
    usageCap: ''
  })
  
  const stripe = useStripe()
  const { addNotification } = useNotification()

  const handleSubscribe = async (plan) => {
    if (!stripe) {
      addNotification({
        type: 'error',
        message: 'Stripe is not loaded. Please try again.'
      })
      return
    }

    // In a real app, this would redirect to Stripe Checkout
    addNotification({
      type: 'success',
      message: `Successfully subscribed to ${plan.name} plan!`
    })
  }

  const handleCreatePlan = () => {
    if (!newPlan.name || !newPlan.basePrice || !newPlan.tokenAllowance) {
      addNotification({
        type: 'error',
        message: 'Please fill in all required fields.'
      })
      return
    }

    const plan = {
      ...newPlan,
      planId: `plan_${Date.now()}`,
      basePrice: parseFloat(newPlan.basePrice),
      tokenAllowance: parseInt(newPlan.tokenAllowance),
      overageRate: parseFloat(newPlan.overageRate) || 0.01,
      overageMarginPercent: parseInt(newPlan.overageMarginPercent) || 15,
      usageCap: parseInt(newPlan.usageCap) || parseInt(newPlan.tokenAllowance) * 2,
      features: [
        `${parseInt(newPlan.tokenAllowance).toLocaleString()} tokens/month`,
        'Usage tracking',
        'Email support'
      ],
      popular: false
    }

    setPlans([...plans, plan])
    setNewPlan({
      name: '',
      basePrice: '',
      tokenAllowance: '',
      overageRate: '',
      overageMarginPercent: '',
      usageCap: ''
    })
    setShowCreateModal(false)

    addNotification({
      type: 'success',
      message: 'Plan created successfully!'
    })
  }

  const handleEditPlan = (plan) => {
    setEditingPlan(plan)
    setNewPlan({
      name: plan.name,
      basePrice: plan.basePrice.toString(),
      tokenAllowance: plan.tokenAllowance.toString(),
      overageRate: plan.overageRate.toString(),
      overageMarginPercent: plan.overageMarginPercent.toString(),
      usageCap: plan.usageCap.toString()
    })
    setShowEditModal(true)
  }

  const handleUpdatePlan = () => {
    const updatedPlans = plans.map(plan => 
      plan.planId === editingPlan.planId 
        ? {
            ...plan,
            ...newPlan,
            basePrice: parseFloat(newPlan.basePrice),
            tokenAllowance: parseInt(newPlan.tokenAllowance),
            overageRate: parseFloat(newPlan.overageRate),
            overageMarginPercent: parseInt(newPlan.overageMarginPercent),
            usageCap: parseInt(newPlan.usageCap),
            features: [
              `${parseInt(newPlan.tokenAllowance).toLocaleString()} tokens/month`,
              ...plan.features.slice(1)
            ]
          }
        : plan
    )

    setPlans(updatedPlans)
    setShowEditModal(false)
    setEditingPlan(null)
    setNewPlan({
      name: '',
      basePrice: '',
      tokenAllowance: '',
      overageRate: '',
      overageMarginPercent: '',
      usageCap: ''
    })

    addNotification({
      type: 'success',
      message: 'Plan updated successfully!'
    })
  }

  const handleDeletePlan = (planId) => {
    setPlans(plans.filter(plan => plan.planId !== planId))
    addNotification({
      type: 'success',
      message: 'Plan deleted successfully!'
    })
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Subscription Plans</h1>
          <p className="text-text-secondary mt-1">
            Configure and manage your subscription offerings
          </p>
        </div>
        
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Plan
        </Button>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card 
            key={plan.planId} 
            variant="feature"
            className={`relative ${plan.popular ? 'border-accent shadow-lg' : ''}`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-accent text-white px-3 py-1 text-sm font-medium rounded-full flex items-center">
                  <Star className="w-3 h-3 mr-1" />
                  Most Popular
                </span>
              </div>
            )}

            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-xl font-semibold text-text-primary">
                  {plan.name}
                </h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-text-primary">
                    ${plan.basePrice}
                  </span>
                  <span className="text-text-secondary">/month</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-gray-50 p-3 rounded-md">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Token Allowance</span>
                    <span className="font-medium">{plan.tokenAllowance.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-3 rounded-md">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Overage Rate</span>
                    <span className="font-medium">${plan.overageRate}/token</span>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-3 rounded-md">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Usage Cap</span>
                    <span className="font-medium">{plan.usageCap.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <ul className="space-y-2">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2">
                <Button
                  onClick={() => handleSubscribe(plan)}
                  className="w-full"
                  variant={plan.popular ? 'primary' : 'outline'}
                >
                  {plan.basePrice === 0 ? 'Get Started' : 'Subscribe'}
                </Button>
                
                <div className="flex space-x-2">
                  <Button
                    onClick={() => handleEditPlan(plan)}
                    variant="outline"
                    size="sm"
                    className="flex-1"
                  >
                    <Edit className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                  
                  <Button
                    onClick={() => handleDeletePlan(plan.planId)}
                    variant="destructive"
                    size="sm"
                    className="flex-1"
                  >
                    <Trash2 className="w-3 h-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Create Plan Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Plan"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Plan Name"
            value={newPlan.name}
            onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
            placeholder="Enter plan name"
            required
          />
          
          <Input
            label="Base Price ($)"
            type="number"
            value={newPlan.basePrice}
            onChange={(e) => setNewPlan({ ...newPlan, basePrice: e.target.value })}
            placeholder="29.99"
            required
          />
          
          <Input
            label="Token Allowance"
            type="number"
            value={newPlan.tokenAllowance}
            onChange={(e) => setNewPlan({ ...newPlan, tokenAllowance: e.target.value })}
            placeholder="10000"
            required
          />
          
          <Input
            label="Overage Rate ($)"
            type="number"
            step="0.001"
            value={newPlan.overageRate}
            onChange={(e) => setNewPlan({ ...newPlan, overageRate: e.target.value })}
            placeholder="0.01"
          />
          
          <Input
            label="Overage Margin (%)"
            type="number"
            value={newPlan.overageMarginPercent}
            onChange={(e) => setNewPlan({ ...newPlan, overageMarginPercent: e.target.value })}
            placeholder="15"
          />
          
          <Input
            label="Usage Cap"
            type="number"
            value={newPlan.usageCap}
            onChange={(e) => setNewPlan({ ...newPlan, usageCap: e.target.value })}
            placeholder="20000"
          />
          
          <div className="flex space-x-3 pt-4">
            <Button
              onClick={() => setShowCreateModal(false)}
              variant="outline"
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreatePlan}
              className="flex-1"
            >
              Create Plan
            </Button>
          </div>
        </div>
      </Modal>

      {/* Edit Plan Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Plan"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Plan Name"
            value={newPlan.name}
            onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
            placeholder="Enter plan name"
            required
          />
          
          <Input
            label="Base Price ($)"
            type="number"
            value={newPlan.basePrice}
            onChange={(e) => setNewPlan({ ...newPlan, basePrice: e.target.value })}
            placeholder="29.99"
            required
          />
          
          <Input
            label="Token Allowance"
            type="number"
            value={newPlan.tokenAllowance}
            onChange={(e) => setNewPlan({ ...newPlan, tokenAllowance: e.target.value })}
            placeholder="10000"
            required
          />
          
          <Input
            label="Overage Rate ($)"
            type="number"
            step="0.001"
            value={newPlan.overageRate}
            onChange={(e) => setNewPlan({ ...newPlan, overageRate: e.target.value })}
            placeholder="0.01"
          />
          
          <Input
            label="Overage Margin (%)"
            type="number"
            value={newPlan.overageMarginPercent}
            onChange={(e) => setNewPlan({ ...newPlan, overageMarginPercent: e.target.value })}
            placeholder="15"
          />
          
          <Input
            label="Usage Cap"
            type="number"
            value={newPlan.usageCap}
            onChange={(e) => setNewPlan({ ...newPlan, usageCap: e.target.value })}
            placeholder="20000"
          />
          
          <div className="flex space-x-3 pt-4">
            <Button
              onClick={() => setShowEditModal(false)}
              variant="outline"
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpdatePlan}
              className="flex-1"
            >
              Update Plan
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}