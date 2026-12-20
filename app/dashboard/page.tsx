'use client'

import { useState } from 'react'

export default function Dashboard() {
  const [logs, setLogs] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const runAgent = async (agent: string) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/agents/${agent}`, { method: 'POST' })
      const data = await res.json()
      setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${agent}: ${JSON.stringify(data)}`, ...prev])
    } catch (e) {
      setLogs(prev => [`Error running ${agent}`, ...prev])
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Autonomous Commerce Dashboard</h1>
      <p className="text-gray-600 mb-8">Add your environment variables in Vercel. Trigger agents or let the daily cron run them autonomously.</p>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {['product-research', 'pricing', 'content', 'support', 'ceo'].map(agent => (
          <button
            key={agent}
            onClick={() => runAgent(agent)}
            disabled={loading}
            className="bg-indigo-600 text-white py-3 rounded-lg capitalize hover:bg-indigo-700 disabled:opacity-50"
          >
            Run {agent.replace('-', ' ')} Agent
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="font-semibold mb-4">Agent Activity Log</h2>
        <div className="space-y-2 max-h-96 overflow-auto font-mono text-sm">
          {logs.length === 0 && <p className="text-gray-400">No activity yet. Run an agent or wait for the daily cron (9:00 UTC).</p>}
          {logs.map((log, i) => <div key={i} className="border-b py-1">{log}</div>)}
        </div>
      </div>

      <div className="mt-8 text-sm text-gray-500">
        High-impact actions require configurable approval. All decisions are logged for audit.
      </div>
    </div>
  )
}