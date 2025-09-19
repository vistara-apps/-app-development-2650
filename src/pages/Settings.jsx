import React, { useState } from 'react'
import { 
  Bell, 
  Mail, 
  Webhook, 
  Key,
  Shield,
  CreditCard,
  User,
  Save
} from 'lucide-react'

export default function Settings() {
  const [notifications, setNotifications] = useState({
    email: true,
    slack: false,
    webhook: true,
    deploymentFailures: true,
    deploymentSuccess: false,
    weeklyReports: true
  })

  const [apiKeys, setApiKeys] = useState({
    vercel: 'vcel_••••••••••••••••••••••••••••••••',
    github: 'ghp_••••••••••••••••••••••••••••••••',
    slack: ''
  })

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-2">Manage your account and integration preferences</p>
      </div>

      <div className="grid gap-8">
        {/* Notification Settings */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Bell className="w-5 h-5 text-gray-700" />
            <h3 className="text-lg font-semibold text-gray-900">Notification Settings</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Email Notifications</p>
                <p className="text-sm text-gray-500">Receive alerts via email</p>
              </div>
              <button
                onClick={() => handleNotificationChange('email')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
                  notifications.email ? 'bg-purple-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications.email ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Slack Integration</p>
                <p className="text-sm text-gray-500">Send alerts to Slack channels</p>
              </div>
              <button
                onClick={() => handleNotificationChange('slack')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
                  notifications.slack ? 'bg-purple-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications.slack ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Webhook Notifications</p>
                <p className="text-sm text-gray-500">Send alerts to custom webhooks</p>
              </div>
              <button
                onClick={() => handleNotificationChange('webhook')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
                  notifications.webhook ? 'bg-purple-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications.webhook ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <hr className="my-4" />

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Deployment Failures</p>
                <p className="text-sm text-gray-500">Get notified when deployments fail</p>
              </div>
              <button
                onClick={() => handleNotificationChange('deploymentFailures')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
                  notifications.deploymentFailures ? 'bg-purple-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications.deploymentFailures ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Deployment Success</p>
                <p className="text-sm text-gray-500">Get notified when deployments succeed</p>
              </div>
              <button
                onClick={() => handleNotificationChange('deploymentSuccess')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
                  notifications.deploymentSuccess ? 'bg-purple-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications.deploymentSuccess ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Weekly Reports</p>
                <p className="text-sm text-gray-500">Receive weekly analytics reports</p>
              </div>
              <button
                onClick={() => handleNotificationChange('weeklyReports')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
                  notifications.weeklyReports ? 'bg-purple-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications.weeklyReports ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* API Keys */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Key className="w-5 h-5 text-gray-700" />
            <h3 className="text-lg font-semibold text-gray-900">API Keys & Integrations</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Vercel API Token</label>
              <div className="flex space-x-2">
                <input
                  type="password"
                  value={apiKeys.vercel}
                  onChange={(e) => setApiKeys(prev => ({ ...prev, vercel: e.target.value }))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                  Update
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">GitHub Personal Access Token</label>
              <div className="flex space-x-2">
                <input
                  type="password"
                  value={apiKeys.github}
                  onChange={(e) => setApiKeys(prev => ({ ...prev, github: e.target.value }))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                  Update
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Slack Webhook URL</label>
              <div className="flex space-x-2">
                <input
                  type="url"
                  value={apiKeys.slack}
                  onChange={(e) => setApiKeys(prev => ({ ...prev, slack: e.target.value }))}
                  placeholder="https://hooks.slack.com/services/..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Account & Billing */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <CreditCard className="w-5 h-5 text-gray-700" />
            <h3 className="text-lg font-semibold text-gray-900">Account & Billing</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <div>
                <p className="font-medium text-purple-900">Pro Plan</p>
                <p className="text-sm text-purple-700">Unlimited projects, AI diagnostics, advanced analytics</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-purple-900">$29/month</p>
                <button className="text-sm text-purple-600 hover:text-purple-800">Manage billing</button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <User className="w-4 h-4" />
                <span>Update Profile</span>
              </button>
              <button className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Shield className="w-4 h-4" />
                <span>Security Settings</span>
              </button>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button className="flex items-center space-x-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
            <Save className="w-4 h-4" />
            <span>Save All Changes</span>
          </button>
        </div>
      </div>
    </div>
  )
}