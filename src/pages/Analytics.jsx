import React, { useMemo } from 'react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  ResponsiveContainer
} from 'recharts'
import { useDeployGuard } from '../context/DeployGuardContext'

const COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b']

export default function Analytics() {
  const { deployments, projects } = useDeployGuard()

  const analyticsData = useMemo(() => {
    // Weekly deployment trends
    const weeklyData = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dayDeployments = deployments.filter(d => {
        const deployDate = new Date(d.startTime)
        return deployDate.toDateString() === date.toDateString()
      })
      
      weeklyData.push({
        date: date.toLocaleDateString('en-US', { weekday: 'short' }),
        successful: dayDeployments.filter(d => d.status === 'success').length,
        failed: dayDeployments.filter(d => d.status === 'failed').length,
        total: dayDeployments.length
      })
    }

    // Status distribution
    const statusData = [
      { name: 'Success', value: deployments.filter(d => d.status === 'success').length, color: '#10b981' },
      { name: 'Failed', value: deployments.filter(d => d.status === 'failed').length, color: '#ef4444' },
      { name: 'Deploying', value: deployments.filter(d => d.status === 'deploying').length, color: '#3b82f6' },
      { name: 'Cancelled', value: deployments.filter(d => d.status === 'cancelled').length, color: '#f59e0b' }
    ].filter(item => item.value > 0)

    // Project performance
    const projectData = projects.map(project => {
      const projectDeployments = deployments.filter(d => d.projectId === project.projectId)
      const successCount = projectDeployments.filter(d => d.status === 'success').length
      const successRate = projectDeployments.length > 0 
        ? Math.round((successCount / projectDeployments.length) * 100)
        : 0

      return {
        name: project.name,
        successRate,
        totalDeployments: projectDeployments.length,
        avgDeployTime: projectDeployments
          .filter(d => d.endTime)
          .reduce((acc, d) => {
            const duration = (new Date(d.endTime) - new Date(d.startTime)) / 1000
            return acc + duration
          }, 0) / Math.max(projectDeployments.filter(d => d.endTime).length, 1)
      }
    })

    return { weeklyData, statusData, projectData }
  }, [deployments, projects])

  const totalDeployments = deployments.length
  const successRate = totalDeployments > 0 
    ? Math.round((deployments.filter(d => d.status === 'success').length / totalDeployments) * 100)
    : 0
  const avgDeployTime = deployments
    .filter(d => d.endTime)
    .reduce((acc, d) => {
      const duration = (new Date(d.endTime) - new Date(d.startTime)) / 1000
      return acc + duration
    }, 0) / Math.max(deployments.filter(d => d.endTime).length, 1)

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-2">Insights into your deployment performance and trends</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500">Total Deployments</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{totalDeployments}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500">Success Rate</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">{successRate}%</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500">Avg Deploy Time</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">{Math.round(avgDeployTime)}s</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500">Active Projects</h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">{projects.length}</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Deployment Trends */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Deployment Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="successful" fill="#10b981" name="Successful" />
              <Bar dataKey="failed" fill="#ef4444" name="Failed" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Deployment Status Distribution */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Deployment Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analyticsData.statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {analyticsData.statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Project Performance */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Success Rates</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.projectData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="successRate" fill="#3b82f6" name="Success Rate %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Project Performance Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Project Performance Details</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Project
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Deployments
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Success Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Deploy Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {analyticsData.projectData.map((project) => (
                <tr key={project.name} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{project.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{project.totalDeployments}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{project.successRate}%</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{Math.round(project.avgDeployTime)}s</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}