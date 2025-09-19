import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { DeployGuardProvider } from './context/DeployGuardContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import Projects from './pages/Projects'
import Settings from './pages/Settings'
import Landing from './pages/Landing'

function App() {
  return (
    <DeployGuardProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </DeployGuardProvider>
  )
}

export default App