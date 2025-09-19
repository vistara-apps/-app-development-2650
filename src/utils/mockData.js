export function generateMockProjects(count = 3) {
  const projectNames = ['my-portfolio', 'ecommerce-app', 'blog-platform', 'dashboard-ui', 'api-service']
  const repositories = [
    'https://github.com/user/my-portfolio',
    'https://github.com/user/ecommerce-app', 
    'https://github.com/user/blog-platform',
    'https://github.com/user/dashboard-ui',
    'https://github.com/user/api-service'
  ]

  return Array.from({ length: count }, (_, i) => ({
    projectId: `proj_${i + 1}`,
    userId: 'user_123',
    platform: 'vercel',
    platformProjectId: `vercel_proj_${i + 1}`,
    name: projectNames[i % projectNames.length],
    repoUrl: repositories[i % repositories.length],
    createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
  }))
}

export function generateMockDeployments(projects, count = 10) {
  const statuses = ['success', 'failed', 'deploying', 'cancelled']
  const branches = ['main', 'develop', 'feature/auth', 'hotfix/login-bug']
  const errors = [
    'Build failed: Module not found',
    'TypeScript compilation error',
    'Test suite failed',
    'Environment variable missing',
    'Memory limit exceeded'
  ]

  return Array.from({ length: count }, (_, i) => {
    const project = projects[Math.floor(Math.random() * projects.length)]
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const startTime = new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
    const endTime = status !== 'deploying' ? new Date(startTime.getTime() + Math.random() * 10 * 60 * 1000) : null

    return {
      deploymentId: `deploy_${Date.now()}_${i}`,
      projectId: project.projectId,
      platformDeploymentId: `vercel_deploy_${i}`,
      commitHash: Math.random().toString(36).substring(2, 9),
      branch: branches[Math.floor(Math.random() * branches.length)],
      status,
      startTime: startTime.toISOString(),
      endTime: endTime?.toISOString() || null,
      errorDetails: status === 'failed' ? errors[Math.floor(Math.random() * errors.length)] : null
    }
  })
}