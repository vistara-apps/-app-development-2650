import React from 'react'
import { Plus, ExternalLink, GitBranch, Calendar } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { useDeployGuard } from '../context/DeployGuardContext'
import StatusBadge from '../components/StatusBadge'

export default function Projects() {
  const { projects, deployments } = useDeployGuard()

  const getProjectStats = (projectId) => {
    const projectDeployments = deployments.filter(d => d.projectId === projectId)
    const latest = projectDeployments[0]
    const successCount = projectDeployments.filter(d => d.status === 'success').length
    const successRate = projectDeployments.length > 0 
      ? Math.round((successCount / projectDeployments.length) * 100)
      : 0

    return { latest, successRate, totalDeployments: projectDeployments.length }
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-600 mt-2">Manage and monitor your Vercel projects</p>
        </div>
        
        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-6">
        {projects.map((project) => {
          const stats = getProjectStats(project.projectId)
          
          return (
            <div key={project.projectId} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
                    {stats.latest && <StatusBadge status={stats.latest.status} />}
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <GitBranch className="w-4 h-4" />
                      <span>{project.repoUrl.split('/').pop()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Created {formatDistanceToNow(new Date(project.createdAt), { addSuffix: true })}</span>
                    </div>
                  </div>
                </div>

                <button className="text-gray-400 hover:text-gray-600">
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 py-4 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{stats.successRate}%</p>
                  <p className="text-sm text-gray-500">Success Rate</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{stats.totalDeployments}</p>
                  <p className="text-sm text-gray-500">Total Deployments</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">
                    {stats.latest ? formatDistanceToNow(new Date(stats.latest.startTime)) : 'Never'}
                  </p>
                  <p className="text-sm text-gray-500">Last Deploy</p>
                </div>
              </div>

              {stats.latest && (
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-500">Latest:</span>
                      <span className="font-medium">{stats.latest.branch}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-500">{stats.latest.commitHash}</span>
                    </div>
                    <span className="text-gray-500">
                      {formatDistanceToNow(new Date(stats.latest.startTime), { addSuffix: true })}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {projects.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <GitBranch className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No projects connected</h3>
          <p className="text-gray-600 mb-6">Connect your Vercel account to start monitoring your projects</p>
          <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">
            Connect Vercel Account
          </button>
        </div>
      )}
    </div>
  )
}