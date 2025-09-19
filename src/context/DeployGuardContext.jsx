import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { generateMockDeployments, generateMockProjects } from '../utils/mockData'

const DeployGuardContext = createContext()

const initialState = {
  user: {
    userId: 'user_123',
    email: 'developer@example.com',
    subscriptionTier: 'pro'
  },
  projects: [],
  deployments: [],
  alerts: [],
  diagnoses: [],
  isLoading: false,
  error: null
}

function deployGuardReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false }
    case 'SET_PROJECTS':
      return { ...state, projects: action.payload }
    case 'SET_DEPLOYMENTS':
      return { ...state, deployments: action.payload }
    case 'ADD_DEPLOYMENT':
      return { ...state, deployments: [action.payload, ...state.deployments] }
    case 'UPDATE_DEPLOYMENT':
      return {
        ...state,
        deployments: state.deployments.map(d => 
          d.deploymentId === action.payload.deploymentId ? action.payload : d
        )
      }
    case 'ADD_ALERT':
      return { ...state, alerts: [action.payload, ...state.alerts] }
    case 'ADD_DIAGNOSIS':
      return { ...state, diagnoses: [action.payload, ...state.diagnoses] }
    case 'TRIGGER_ROLLBACK':
      return {
        ...state,
        deployments: state.deployments.map(d => 
          d.deploymentId === action.payload.deploymentId 
            ? { ...d, status: 'rolling_back' }
            : d
        )
      }
    default:
      return state
  }
}

export function DeployGuardProvider({ children }) {
  const [state, dispatch] = useReducer(deployGuardReducer, initialState)

  useEffect(() => {
    // Initialize with mock data
    const projects = generateMockProjects(3)
    const deployments = generateMockDeployments(projects, 15)
    
    dispatch({ type: 'SET_PROJECTS', payload: projects })
    dispatch({ type: 'SET_DEPLOYMENTS', payload: deployments })

    // Simulate real-time updates
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        const newDeployment = generateMockDeployments(projects, 1)[0]
        dispatch({ type: 'ADD_DEPLOYMENT', payload: newDeployment })
        
        if (newDeployment.status === 'failed') {
          dispatch({ 
            type: 'ADD_ALERT', 
            payload: {
              alertId: `alert_${Date.now()}`,
              projectId: newDeployment.projectId,
              deploymentId: newDeployment.deploymentId,
              type: 'deployment_failed',
              message: `Deployment failed for ${projects.find(p => p.projectId === newDeployment.projectId)?.name}`,
              status: 'active',
              timestamp: new Date().toISOString()
            }
          })
        }
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const actions = {
    triggerRollback: (deploymentId) => {
      dispatch({ type: 'TRIGGER_ROLLBACK', payload: { deploymentId } })
      
      // Simulate rollback completion
      setTimeout(() => {
        dispatch({
          type: 'UPDATE_DEPLOYMENT',
          payload: {
            deploymentId,
            status: 'success',
            endTime: new Date().toISOString()
          }
        })
      }, 3000)
    },

    triggerRedeploy: (projectId) => {
      const newDeployment = generateMockDeployments(state.projects.filter(p => p.projectId === projectId), 1)[0]
      newDeployment.status = 'deploying'
      dispatch({ type: 'ADD_DEPLOYMENT', payload: newDeployment })
      
      // Simulate deployment completion
      setTimeout(() => {
        dispatch({
          type: 'UPDATE_DEPLOYMENT',
          payload: {
            ...newDeployment,
            status: 'success',
            endTime: new Date().toISOString()
          }
        })
      }, 5000)
    },

    generateDiagnosis: async (deployment) => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true })
        
        // Mock AI diagnosis (in real app, this would call OpenAI API)
        const mockDiagnosis = {
          diagnosisId: `diagnosis_${Date.now()}`,
          deploymentId: deployment.deploymentId,
          rootCause: deployment.errorDetails || 'Build failed due to TypeScript compilation errors',
          suggestedFix: 'Fix TypeScript errors in src/components/Header.tsx line 24: Property "className" does not exist on type "IntrinsicAttributes"',
          analysisTimestamp: new Date().toISOString()
        }
        
        await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API call
        
        dispatch({ type: 'ADD_DIAGNOSIS', payload: mockDiagnosis })
        dispatch({ type: 'SET_LOADING', payload: false })
        
        return mockDiagnosis
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message })
        return null
      }
    }
  }

  return (
    <DeployGuardContext.Provider value={{ ...state, ...actions }}>
      {children}
    </DeployGuardContext.Provider>
  )
}

export const useDeployGuard = () => {
  const context = useContext(DeployGuardContext)
  if (!context) {
    throw new Error('useDeployGuard must be used within a DeployGuardProvider')
  }
  return context
}