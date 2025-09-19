import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  FolderOpen, 
  BarChart3, 
  Settings, 
  Zap,
  Shield
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/app', icon: LayoutDashboard, end: true },
  { name: 'Projects', href: '/app/projects', icon: FolderOpen },
  { name: 'Analytics', href: '/app/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/app/settings', icon: Settings },
]

export default function Sidebar() {
  return (
    <div className="fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 pt-20">
      <div className="px-4 py-6">
        <nav className="space-y-2">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-8 p-4 bg-gradient-purple rounded-lg text-white">
          <div className="flex items-center space-x-2 mb-2">
            <Shield className="w-5 h-5" />
            <span className="font-medium">Pro Features</span>
          </div>
          <p className="text-sm text-purple-100 mb-3">
            AI-powered diagnostics and advanced analytics
          </p>
          <div className="flex items-center space-x-1 text-xs">
            <Zap className="w-3 h-3" />
            <span>Active</span>
          </div>
        </div>
      </div>
    </div>
  )
}