import React, { useState } from 'react'
import { 
  GitBranch, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  RotateCcw,
  Play,
  ExternalLink,
  Activity
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { useDeployGuard } from '../context/DeployGuardContext'
import StatusBadge from './StatusBadge'

export default function DeploymentCard({ deployment, project, variant = 'default' }) {
  const { triggerRollback, triggerRedeploy, generateDiagnosis, diagnoses } = useDeployGuard()
  const [isGeneratingDiagnosis, setIsGeneratingDiagnosis] = useState(false)
  
  const diagnosis = diagnoses.find(d => d.deploymentId === deployment.deploymentId)

  const handleDiagnosis = async () => {
    setIsGeneratingDiagnosis(true)
    await generateDiagnosis(deployment)
    setIsGeneratingDiagnosis(false)
  }

  const getStatusIcon = () => {
    switch (deployment.status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'failed':
        return <AlertTriangle className="w-5 h-5 text-red-500" />
      case 'deploying':
      case 'rolling_back':
        return <Activity className="w-5 h-5 text-blue-500 animate-pulse" />
      default:
        return <Clock className="w-5 h-5 text-gray-400" />
    }
  }

  return (
    <div className={`bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow ${
      variant === 'compact' ? 'p-4' : ''
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {getStatusIcon()}
          <div>
            <h3 className="font-medium text-gray-900">{project?.name}</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <GitBranch className="w-4 h-4" />
              <span>{deployment.branch}</span>
              <span>•</span>
              <span>{deployment.commitHash}</span>
            </div>
          </div>
        </div>
        
        <StatusBadge status={deployment.status} />
      </div>

      <div className="space-y-3">
        <div className="text-sm text-gray-500">
          Started {formatDistanceToNow(new Date(deployment.startTime), { addSuffix: true })}
          {deployment.endTime && (
            <span> • Completed in {
              Math.round((new Date(deployment.endTime) - new Date(deployment.startTime)) / 1000)
            }s</span>
          )}
        </div>

        {deployment.errorDetails && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-sm text-red-700">{deployment.errorDetails}</p>
          </div>
        )}

        {diagnosis && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
            <h4 className="font-medium text-blue-900">AI Diagnosis</h4>
            <p className="text-sm text-blue-700"><strong>Root Cause:</strong> {diagnosis.rootCause}</p>
            <p className="text-sm text-blue-700"><strong>Suggested Fix:</strong> {diagnosis.suggestedFix}</p>
          </div>
        )}

        <div className="flex items-center space-x-2 pt-2">
          {deployment.status === 'failed' && (
            <>
              <button
                onClick={() => triggerRollback(deployment.deploymentId)}
                className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-orange-100 text-orange-700 rounded-md hover:bg-orange-200 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Rollback</span>
              </button>
              
              <button
                onClick={() => triggerRedeploy(project.projectId)}
                className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-green-100 text-green-700 rounded-md hover:bg-green-200 transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>Redeploy</span>
              </button>

              {!diagnosis && (
                <button
                  onClick={handleDiagnosis}
                  disabled={isGeneratingDiagnosis}
                  className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200 transition-colors disabled:opacity-50"
                >
                  <Activity className={`w-4 h-4 ${isGeneratingDiagnosis ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingDiagnosis ? 'Analyzing...' : 'AI Diagnosis'}</span>
                </button>
              )}
            </>
          )}
          
          <button className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors">
            <ExternalLink className="w-4 h-4" />
            <span>View Logs</span>
          </button>
        </div>
      </div>
    </div>
  )
}