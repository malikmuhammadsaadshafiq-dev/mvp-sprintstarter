'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'

export function StackPicker() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  
  const questions = [
    {
      id: 'type',
      question: 'What type of project?',
      options: ['Web App', 'Landing Page', 'API/Backend', 'Mobile App']
    },
    {
      id: 'team',
      question: 'Team size?',
      options: ['Solo', 'Small (2-3)', 'Team (4+)']
    },
    {
      id: 'complexity',
      question: 'Complexity level?',
      options: ['Simple CRUD', 'Real-time', 'Data Heavy', 'Static']
    }
  ]

  const getRecommendation = () => {
    const [type, team, complexity] = answers
    if (type === 'Landing Page') return { name: 'Astro + Tailwind', reason: 'Static site generation with zero JS by default' }
    if (complexity === 'Real-time') return { name: 'Next.js + Socket.io', reason: 'Full-stack React with real-time capabilities' }
    if (team === 'Solo' && complexity === 'Simple CRUD') return { name: 'Vite + React + Node', reason: 'Fast dev server, minimal config, ship today' }
    if (type === 'API/Backend') return { name: 'Express + PostgreSQL', reason: 'Boring tech that just works' }
    return { name: 'Next.js + Prisma', reason: 'The boring default for 2024 web apps' }
  }

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer]
    setAnswers(newAnswers)
    if (newAnswers.length < questions.length) {
      setStep(step + 1)
    }
  }

  const reset = () => {
    setStep(0)
    setAnswers([])
  }

  if (step >= questions.length) {
    const rec = getRecommendation()
    return (
      <div className="h-full flex flex-col justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 bg-[#a78bfa]/20 rounded-full flex items-center justify-center mx-auto">
            <Check className="w-6 h-6 text-[#a78bfa]" />
          </div>
          <h3 className="text-white font-semibold text-xl">Recommended Stack</h3>
          <div className="bg-[#0a0a0a] rounded-xl p-6 border border-white/[.08]">
            <div className="text-[#a78bfa] font-bold text-2xl mb-2">{rec.name}</div>
            <p className="text-white/60 text-sm">{rec.reason}</p>
          </div>
          <button
            onClick={reset}
            className="text-white/60 text-sm hover:text-white transition-colors underline"
          >
            Start over
          </button>
        </div>
      </div>
    )
  }

  const currentQ = questions[step]

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-semibold">Smart Stack Picker</h3>
        <span className="text-white/40 text-sm">Step {step + 1} of {questions.length}</span>
      </div>
      
      <div className="flex-1">
        <h4 className="text-white/80 text-lg mb-6">{currentQ.question}</h4>
        <div className="grid grid-cols-1 gap-3">
          {currentQ.options.map((option) => (
            <button
              key={option}
              onClick={() => handleAnswer(option)}
              className="w-full text-left p-4 rounded-xl bg-[#0a0a0a] border border-white/[.08] hover:border-[#a78bfa]/50 hover:bg-white/5 transition-all text-white font-medium"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}