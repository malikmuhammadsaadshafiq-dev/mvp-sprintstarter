'use client'

import { Copy, Check } from 'lucide-react'
import { useState } from 'react'

const templates = [
  {
    name: 'Vite + Tailwind + Vercel',
    description: 'Modern frontend stack with instant deployment',
    script: `npm create vite@latest my-app -- --template react
cd my-app
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
# Configure tailwind.config.js
npm run dev`
  },
  {
    name: 'Next.js + Prisma + Railway',
    description: 'Full-stack React with database hosting',
    script: `npx create-next-app@latest my-app
cd my-app
npm install prisma @prisma/client
npx prisma init
# Add DATABASE_URL to .env
npx prisma db push`
  },
  {
    name: 'Express + PostgreSQL + Docker',
    description: 'Backend API with containerized database',
    script: `mkdir my-api && cd my-api
npm init -y
npm install express pg cors dotenv
# Create Dockerfile
# Create docker-compose.yml
docker-compose up -d`
  }
]

export function DeployTemplates({ onCopy }: { onCopy: () => void }) {
  const [copied, setCopied] = useState<number | null>(null)

  const copyScript = (script: string, idx: number) => {
    navigator.clipboard.writeText(script)
    setCopied(idx)
    onCopy()
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div>
      <h3 className="text-white font-semibold mb-4">One-Click Deploy Templates</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {templates.map((template, idx) => (
          <div key={idx} className="bg-[#0a0a0a] rounded-xl border border-white/[.08] p-4 hover:border-white/[.15] transition-colors">
            <div className="flex items-start justify-between mb-2">
              <h4 className="text-white font-medium text-sm">{template.name}</h4>
              <button
                onClick={() => copyScript(template.script, idx)}
                className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-white/60 hover:text-white"
              >
                {copied === idx ? <Check className="w-4 h-4 text-[#30a46c]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-white/50 text-xs mb-3">{template.description}</p>
            <pre className="text-xs text-white/40 bg-black/50 p-2 rounded-lg overflow-x-auto font-mono">
              {template.script.split('\n')[0]}...
            </pre>
          </div>
        ))}
      </div>
    </div>
  )
}