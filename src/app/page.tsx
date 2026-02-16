'use client'

import { useState, useEffect } from 'react'
import { StackPicker } from '@/components/StackPicker'
import { CountdownTimer } from '@/components/CountdownTimer'
import { DeployTemplates } from '@/components/DeployTemplates'
import { 
  Plus, 
  Trash2, 
  Search, 
  Settings, 
  LayoutDashboard, 
  Home, 
  Clock,
  Download,
  X
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Project {
  id: string
  name: string
  description: string
  author: string
  status: 'planning' | 'coding' | 'deploying' | 'completed'
  stack: string
  createdAt: string
  hoursSpent: number
}

export default function SprintStarter() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'status'>('date')
  const [darkMode, setDarkMode] = useState(true)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    author: '',
    stack: ''
  })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    const saved = localStorage.getItem('sprint-projects')
    if (saved) {
      setProjects(JSON.parse(saved))
    } else {
      setProjects([
        {
          id: '1',
          name: 'Jmail Privacy Client',
          description: 'A lightweight email interface focused on privacy and speed. Built with React and Node.js to handle high-volume inbox management with end-to-end encryption.',
          author: 'Sarah Chen',
          status: 'completed',
          stack: 'Vite + React + Express',
          createdAt: '2024-03-15',
          hoursSpent: 5
        },
        {
          id: '2',
          name: 'Spate Portfolio',
          description: 'A retro-inspired personal website with bento grid layout. Features smooth transitions and dark mode toggle for that premium developer portfolio feel.',
          author: 'Alex Rivera',
          status: 'coding',
          stack: 'Next.js + Tailwind',
          createdAt: '2024-03-14',
          hoursSpent: 3
        },
        {
          id: '3',
          name: 'TaskMaster Pro',
          description: 'A no-nonsense task management tool for indie hackers. Drag and drop interface with local-first data storage and markdown support for task descriptions.',
          author: 'Jordan Kim',
          status: 'planning',
          stack: 'React + TypeScript + Node',
          createdAt: '2024-03-16',
          hoursSpent: 0
        },
        {
          id: '4',
          name: 'ClipSync',
          description: 'Cross-platform clipboard manager for developers. Syncs text snippets across devices with AES encryption and keyboard shortcut support.',
          author: 'Morgan Blake',
          status: 'deploying',
          stack: 'Tauri + Rust + React',
          createdAt: '2024-03-13',
          hoursSpent: 4
        },
        {
          id: '5',
          name: 'InvoiceGen',
          description: 'Simple invoice generator for freelancers. Creates PDF invoices from JSON data with customizable templates and automatic tax calculations.',
          author: 'Casey Zhang',
          status: 'completed',
          stack: 'Next.js + Puppeteer',
          createdAt: '2024-03-12',
          hoursSpent: 5
        },
        {
          id: '6',
          name: 'DevDash',
          description: 'Developer dashboard aggregating GitHub stats, StackOverflow reputation, and Hacker News karma in one minimal interface.',
          author: 'Riley Park',
          status: 'coding',
          stack: 'SvelteKit + Tailwind',
          createdAt: '2024-03-11',
          hoursSpent: 2
        },
        {
          id: '7',
          name: 'MarkdownBlog',
          description: 'Zero-config blog platform using Markdown files. Features syntax highlighting, RSS feeds, and automatic OG image generation.',
          author: 'Taylor Swift',
          status: 'planning',
          stack: 'Astro + MDX',
          createdAt: '2024-03-10',
          hoursSpent: 1
        },
        {
          id: '8',
          name: 'LinkHub',
          description: 'Self-hosted Linktree alternative with analytics. Track click-through rates and visitor locations without third-party cookies.',
          author: 'Quinn Martinez',
          status: 'completed',
          stack: 'Remix + Prisma',
          createdAt: '2024-03-09',
          hoursSpent: 5
        },
        {
          id: '9',
          name: 'FocusTimer',
          description: 'Pomodoro timer with strict accountability. Automatically blocks distracting websites during focus sessions using browser extension APIs.',
          author: 'Avery Johnson',
          status: 'coding',
          stack: 'React + WebExtension API',
          createdAt: '2024-03-08',
          hoursSpent: 3
        },
        {
          id: '10',
          name: 'APIStatus',
          description: 'Status page generator for API endpoints. Monitors uptime every 30 seconds and generates static HTML reports for GitHub Pages hosting.',
          author: 'Drew Wilson',
          status: 'deploying',
          stack: 'Go + Templ',
          createdAt: '2024-03-07',
          hoursSpent: 4
        },
        {
          id: '11',
          name: 'SnippetBox',
          description: 'Code snippet manager with syntax highlighting for 50+ languages. Organizes snippets by language and tags with full-text search.',
          author: 'Jamie Lee',
          status: 'completed',
          stack: 'Vue + Firebase',
          createdAt: '2024-03-06',
          hoursSpent: 5
        },
        {
          id: '12',
          name: 'CryptoTrack',
          description: 'Minimal crypto portfolio tracker. Fetches prices from CoinGecko API and calculates gains/losses with cost basis tracking.',
          author: 'Robin Banks',
          status: 'planning',
          stack: 'React Native + Expo',
          createdAt: '2024-03-05',
          hoursSpent: 0
        }
      ])
    }
    setTimeout(() => setLoading(false), 800)
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('sprint-projects', JSON.stringify(projects))
    }
  }, [projects, loading])

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const filteredProjects = projects
    .filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.author.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'status') return a.status.localeCompare(b.status)
      return 0
    })

  const handleDelete = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id))
    setToast({ message: 'Project deleted successfully', type: 'success' })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errors: Record<string, string> = {}
    
    if (!formData.name.trim()) errors.name = 'Project name is required'
    if (!formData.description.trim()) errors.description = 'Description is required'
    if (!formData.author.trim()) errors.author = 'Author name is required'
    if (!formData.stack.trim()) errors.stack = 'Tech stack is required'
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    const newProject: Project = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      author: formData.author,
      status: 'planning',
      stack: formData.stack,
      createdAt: new Date().toISOString().split('T')[0],
      hoursSpent: 0
    }

    setProjects(prev => [newProject, ...prev])
    setFormData({ name: '', description: '', author: '', stack: '' })
    setFormErrors({})
    setShowForm(false)
    setToast({ message: 'Project created successfully', type: 'success' })
  }

  const exportData = () => {
    const dataStr = JSON.stringify(projects, null, 2)
    navigator.clipboard.writeText(dataStr)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const totalProjects = projects.length
  const completedProjects = projects.filter(p => p.status === 'completed').length
  const completionRate = totalProjects > 0 ? Math.round((completedProjects / totalProjects) * 100) : 0
  const statusBreakdown = {
    planning: projects.filter(p => p.status === 'planning').length,
    coding: projects.filter(p => p.status === 'coding').length,
    deploying: projects.filter(p => p.status === 'deploying').length,
    completed: completedProjects
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 bg-white/10 rounded-lg"></div>
          <div className="h-4 w-32 bg-white/10 rounded-lg mx-auto"></div>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("min-h-screen transition-colors duration-200", darkMode ? "bg-[#0a0a0a]" : "bg-gray-50")}>
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 transition-all duration-300">
          <div className={cn(
            "px-4 py-3 rounded-lg shadow-lg flex items-center gap-2",
            toast.type === 'success' ? "bg-[#30a46c] text-white" : "bg-[#e5484d] text-white"
          )}>
            <span className="text-sm font-medium">{toast.message}</span>
            <button onClick={() => setToast(null)} className="hover:opacity-70">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <nav className="sticky top-0 z-40 border-b border-white/[.08] bg-[#0a0a0a]/80 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-white font-semibold text-lg tracking-tight">SprintStarter</h1>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveTab('home')}
                className={cn(
                  "px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2",
                  activeTab === 'home' 
                    ? "bg-[#a78bfa]/10 text-[#a78bfa]" 
                    : "text-white/70 hover:text-white hover:bg-white/5"
                )}
              >
                <Home className="w-4 h-4" />
                Home
              </button>
              <button
                onClick={() => setActiveTab('dashboard')}
                className={cn(
                  "px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2",
                  activeTab === 'dashboard' 
                    ? "bg-[#a78bfa]/10 text-[#a78bfa]" 
                    : "text-white/70 hover:text-white hover:bg-white/5"
                )}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={cn(
                  "px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2",
                  activeTab === 'settings' 
                    ? "bg-[#a78bfa]/10 text-[#a78bfa]" 
                    : "text-white/70 hover:text-white hover:bg-white/5"
                )}
              >
                <Settings className="w-4 h-4" />
                Settings
              </button>
            </div>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-200 active:scale-95 transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Sprint
          </button>
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <div className="space-y-8">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-4xl font-semibold text-white tracking-tight">Ship your MVP in 5 hours</h2>
              <p className="text-white/60 max-w-xl mx-auto text-base">
                Inspired by community feedback from developers who want to build fast without boilerplate decisions.
              </p>
            </div>

            <div className="bento-grid mb-12">
              <div className="feature bg-[#141414] rounded-[20px] border border-white/[.08] p-6 hover:border-white/[.15] transition-colors">
                <StackPicker />
              </div>
              <div className="tall bg-[#141414] rounded-[20px] border border-white/[.08] p-6 hover:border-white/[.15] transition-colors">
                <CountdownTimer />
              </div>
              <div className="wide bg-[#141414] rounded-[20px] border border-white/[.08] p-6 hover:border-white/[.15] transition-colors">
                <DeployTemplates onCopy={() => setToast({ message: 'Template copied!', type: 'success' })} />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-semibold text-lg">Active Sprints</h3>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                    <input
                      type="text"
                      placeholder="Search projects..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-[#141414] border border-white/[.08] rounded-md pl-9 pr-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#a78bfa] focus:outline-none focus:ring-2 focus:ring-[#a78bfa]/20 w-64"
                    />
                  </div>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-[#141414] border border-white/[.08] rounded-md px-3 py-2 text-sm text-white focus:border-[#a78bfa] focus:outline-none"
                  >
                    <option value="date">Sort by Date</option>
                    <option value="name">Sort by Name</option>
                    <option value="status">Sort by Status</option>
                  </select>
                </div>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-12 text-center">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-6 h-6 text-white/40" />
                  </div>
                  <h4 className="text-white font-medium mb-2">No projects found</h4>
                  <p className="text-white/60 text-sm mb-4">Get started by creating your first 5-hour sprint</p>
                  <button
                    onClick={() => setShowForm(true)}
                    className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
                  >
                    Add your first project
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProjects.map((project) => (
                    <div 
                      key={project.id} 
                      className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6 hover:border-white/[.15] transition-all group"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-white font-medium mb-1">{project.name}</h4>
                          <p className="text-white/60 text-sm">by {project.author}</p>
                        </div>
                        <button
                          onClick={() => handleDelete(project.id)}
                          className="opacity-0 group-hover:opacity-100 p-2 hover:bg-white/5 rounded-md transition-all text-white/40 hover:text-[#e5484d]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-white/70 text-sm mb-4 line-clamp-2">{project.description}</p>
                      <div className="flex items-center justify-between text-xs">
                        <span className={cn(
                          "px-2 py-1 rounded-full font-medium",
                          project.status === 'completed' && "bg-[#30a46c]/20 text-[#30a46c]",
                          project.status === 'coding' && "bg-[#a78bfa]/20 text-[#a78bfa]",
                          project.status === 'planning' && "bg-[#f0a000]/20 text-[#f0a000]",
                          project.status === 'deploying' && "bg-blue-500/20 text-blue-400"
                        )}>
                          {project.status}
                        </span>
                        <span className="text-white/40">{project.hoursSpent}h elapsed</span>
                      </div>
                      <div className="mt-4 pt-4 border-t border-white/[.08]">
                        <span className="text-white/50 text-xs">{project.stack}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <h2 className="text-2xl font-semibold text-white mb-6">Dashboard</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6">
                <div className="text-white/60 text-sm mb-2">Total Projects</div>
                <div className="text-3xl font-semibold text-white">{totalProjects}</div>
              </div>
              <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6">
                <div className="text-white/60 text-sm mb-2">Completion Rate</div>
                <div className="text-3xl font-semibold text-[#a78bfa]">{completionRate}%</div>
              </div>
              <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6">
                <div className="text-white/60 text-sm mb-2">Completed</div>
                <div className="text-3xl font-semibold text-[#30a46c]">{completedProjects}</div>
              </div>
              <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6">
                <div className="text-white/60 text-sm mb-2">In Progress</div>
                <div className="text-3xl font-semibold text-[#f0a000]">{totalProjects - completedProjects}</div>
              </div>
            </div>

            <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6">
              <h3 className="text-white font-semibold mb-6">Status Breakdown</h3>
              <div className="space-y-4">
                {Object.entries(statusBreakdown).map(([status, count]) => (
                  <div key={status} className="flex items-center gap-4">
                    <div className="w-24 text-white/70 text-sm capitalize">{status}</div>
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          status === 'completed' && "bg-[#30a46c]",
                          status === 'coding' && "bg-[#a78bfa]",
                          status === 'planning' && "bg-[#f0a000]",
                          status === 'deploying' && "bg-blue-500"
                        )}
                        style={{ width: `${totalProjects > 0 ? (count / totalProjects) * 100 : 0}%` }}
                      />
                    </div>
                    <div className="w-8 text-white text-sm text-right">{count}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6">
              <h3 className="text-white font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {projects.slice(0, 5).map((project) => (
                  <div key={project.id} className="flex items-center justify-between py-2 border-b border-white/[.08] last:border-0">
                    <div>
                      <div className="text-white text-sm font-medium">{project.name}</div>
                      <div className="text-white/50 text-xs">Created on {project.createdAt}</div>
                    </div>
                    <span className={cn(
                      "text-xs px-2 py-1 rounded-full",
                      project.status === 'completed' ? "bg-[#30a46c]/20 text-[#30a46c]" : "bg-white/10 text-white/70"
                    )}>
                      {project.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-8">
            <h2 className="text-2xl font-semibold text-white mb-6">Settings</h2>
            
            <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-medium mb-1">Dark Mode</h3>
                  <p className="text-white/60 text-sm">Toggle between dark and light theme</p>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={cn(
                    "w-12 h-6 rounded-full transition-colors relative",
                    darkMode ? "bg-[#a78bfa]" : "bg-white/20"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 w-4 h-4 rounded-full bg-white transition-all",
                    darkMode ? "left-7" : "left-1"
                  )} />
                </button>
              </div>

              <div className="border-t border-white/[.08] pt-6">
                <h3 className="text-white font-medium mb-4">Display Name</h3>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="e.g., Alex Rivera"
                    className="flex-1 bg-[#0a0a0a] border border-white/[.08] rounded-md px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#a78bfa] focus:outline-none"
                  />
                  <button 
                    onClick={() => setToast({ message: 'Name updated', type: 'success' })}
                    className="bg-white text-black px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors"
                  >
                    Save
                  </button>
                </div>
              </div>

              <div className="border-t border-white/[.08] pt-6">
                <h3 className="text-white font-medium mb-1">Export Data</h3>
                <p className="text-white/60 text-sm mb-4">Download all your project data as JSON</p>
                <button
                  onClick={exportData}
                  className="flex items-center gap-2 bg-[#141414] border border-white/[.08] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-white/5 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Copy to Clipboard
                </button>
              </div>
            </div>

            <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6">
              <h3 className="text-white font-medium mb-2">About SprintStarter</h3>
              <p className="text-white/60 text-sm mb-4">
                Built for developers who want to ship fast. Inspired by community feedback from Reddit discussions about rapid prototyping and the Jmail 5-hour challenge.
              </p>
              <p className="text-white/40 text-xs">Inspired by community feedback</p>
            </div>
          </div>
        )}
      </main>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-semibold text-lg">Start New Sprint</h3>
              <button 
                onClick={() => setShowForm(false)}
                className="p-2 hover:bg-white/5 rounded-md transition-colors text-white/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Project Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g., Jmail Clone"
                  className={cn(
                    "w-full bg-[#0a0a0a] border rounded-md px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2",
                    formErrors.name 
                      ? "border-[#e5484d] focus:border-[#e5484d] focus:ring-[#e5484d]/20" 
                      : "border-white/[.08] focus:border-[#a78bfa] focus:ring-[#a78bfa]/20"
                  )}
                />
                {formErrors.name && <p className="text-[#e5484d] text-xs mt-1">{formErrors.name}</p>}
              </div>

              <div>
                <label className="block text-white/70 text-sm mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="e.g., A privacy-focused email client built in 5 hours"
                  rows={3}
                  className={cn(
                    "w-full bg-[#0a0a0a] border rounded-md px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 resize-none",
                    formErrors.description 
                      ? "border-[#e5484d] focus:border-[#e5484d] focus:ring-[#e5484d]/20" 
                      : "border-white/[.08] focus:border-[#a78bfa] focus:ring-[#a78bfa]/20"
                  )}
                />
                {formErrors.description && <p className="text-[#e5484d] text-xs mt-1">{formErrors.description}</p>}
              </div>

              <div>
                <label className="block text-white/70 text-sm mb-2">Author Name</label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData({...formData, author: e.target.value})}
                  placeholder="e.g., Sarah Chen"
                  className={cn(
                    "w-full bg-[#0a0a0a] border rounded-md px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2",
                    formErrors.author 
                      ? "border-[#e5484d] focus:border-[#e5484d] focus:ring-[#e5484d]/20" 
                      : "border-white/[.08] focus:border-[#a78bfa] focus:ring-[#a78bfa]/20"
                  )}
                />
                {formErrors.author && <p className="text-[#e5484d] text-xs mt-1">{formErrors.author}</p>}
              </div>

              <div>
                <label className="block text-white/70 text-sm mb-2">Tech Stack</label>
                <input
                  type="text"
                  value={formData.stack}
                  onChange={(e) => setFormData({...formData, stack: e.target.value})}
                  placeholder="e.g., Vite + React + Node.js"
                  className={cn(
                    "w-full bg-[#0a0a0a] border rounded-md px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2",
                    formErrors.stack 
                      ? "border-[#e5484d] focus:border-[#e5484d] focus:ring-[#e5484d]/20" 
                      : "border-white/[.08] focus:border-[#a78bfa] focus:ring-[#a78bfa]/20"
                  )}
                />
                {formErrors.stack && <p className="text-[#e5484d] text-xs mt-1">{formErrors.stack}</p>}
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-4 py-2 rounded-md text-sm font-medium text-white/70 hover:bg-white/5 transition-colors border border-white/[.08]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-white text-black px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 active:scale-95 transition-all"
                >
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="border-t border-white/[.08] mt-20 py-8">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <p className="text-white/40 text-sm">Inspired by community feedback from Reddit</p>
        </div>
      </footer>
    </div>
  )
}