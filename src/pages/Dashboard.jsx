import React from 'react'
import { 
  Activity, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  GitBranch
} from 'lucide-react'
import { useDeployGuard } from '../context/DeployGuardContext'
import DeploymentCard from '../components/DeploymentCard'

export default function Dashboard() {
  const { projects, deployments, alerts } = useDeployGuard()
  
  const recentDeployments = deployments.slice(0, 8)
  const successRate = deployments.length > 0 
    ? Math.round((deployments.filter(d => d.status === 'success').length / deployments.length) * 100)
    : 0
  const activeDeployments = deployments.filter(d => d.status === 'deploying' || d.status === 'rolling_back').length
  const failedDeployments = deployments.filter(d => d.status === 'failed').length

  const stats = [
    {
      name: 'Success Rate',
      value: `${successRate}%`,
      icon: TrendingUp,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      name: 'Active Deployments',
      value: activeDeployments,
      icon: Activity,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      name: 'Failed This Week',
      value: failedDeployments,
      icon: AlertTriangle,
      color: 'text-red-600',
      bg: 'bg-red-100'
    },
    {
      name: 'Total Projects',
      value: projects.length,
      icon: GitBranch,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Monitor your deployments and get instant insights</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.bg} ${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Alerts */}
      {alerts.filter(alert => alert.status === 'active').length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="font-medium text-red-900">Active Alerts</h3>
          </div>
          <div className="space-y-2">
            {alerts.filter(alert => alert.status === 'active').slice(0, 3).map((alert) => (
              <p key={alert.alertId} className="text-sm text-red-700">{alert.message}</p>
            ))}
          </div>
        </div>
      )}

      {/* Recent Deployments */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Recent Deployments</h2>
          <button className="text-purple-600 hover:text-purple-700 font-medium">
            View All
          </button>
        </div>

        {recentDeployments.length > 0 ? (
          <div className="grid gap-6">
            {recentDeployments.map((deployment) => {
              const project = projects.find(p => p.projectId === deployment.projectId)
              return (
                <DeploymentCard 
                  key={deployment.deploymentId}
                  deployment={deployment}
                  project={project}
                />
              )
            })}
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No deployments yet</h3>
            <p className="text-gray-600">Connect your Vercel projects to start monitoring deployments</p>
          </div>
        )}
      </div>
    </div>
  )
}