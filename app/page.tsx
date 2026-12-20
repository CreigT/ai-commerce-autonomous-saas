import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Autonomous AI Commerce SaaS</h1>
          <p className="text-xl mb-8 opacity-90">
            A complete AI-native commerce company operated entirely by specialized AI agents. 
            You are the legal owner. The AI runs 24/7.
          </p>
          <div className="space-x-4">
            <Link href="/dashboard" className="bg-white text-indigo-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
              Open Dashboard
            </Link>
            <a href="#pricing" className="border border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10">
              View Pricing
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">1. Add Variables</h3>
            <p>Set your API keys (OpenAI, Stripe, suppliers) in the dashboard. That's your only routine action.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">2. Agents Take Over</h3>
            <p>CEO, Sales, Product Research, Pricing, Support, Finance agents run autonomously via daily cron.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">3. Profit & Monitor</h3>
            <p>Watch KPIs, approve high-impact actions if configured, and scale. Full audit trails included.</p>
          </div>
        </div>
      </section>

      {/* Pricing / Paywall */}
      <section id="pricing" className="py-16 bg-gray-100 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Reasonable Paywalls for the Masses</h2>
          <p className="mb-10 text-gray-600">Start free. Unlock full autonomous agents with a simple subscription.</p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow">
              <h3 className="text-2xl font-bold">Starter</h3>
              <p className="text-4xl font-bold my-4">Free</p>
              <ul className="text-left space-y-2 mb-6">
                <li>✓ Landing & Basic Dashboard</li>
                <li>✓ Manual Agent Triggers</li>
                <li>✓ Limited Research Runs</li>
              </ul>
              <Link href="/dashboard" className="block bg-indigo-600 text-white py-3 rounded-lg font-semibold">Get Started</Link>
            </div>
            <div className="bg-indigo-600 text-white p-8 rounded-xl shadow relative">
              <span className="absolute top-0 right-0 bg-yellow-400 text-black text-xs px-3 py-1 rounded-bl">Popular</span>
              <h3 className="text-2xl font-bold">Autonomous</h3>
              <p className="text-4xl font-bold my-4">$49<span className="text-lg">/mo</span></p>
              <ul className="text-left space-y-2 mb-6">
                <li>✓ Full Multi-Agent Suite</li>
                <li>✓ Daily Autonomous Cron</li>
                <li>✓ Product Creation & Pricing</li>
                <li>✓ Support & Finance Agents</li>
                <li>✓ Unlimited + Priority</li>
              </ul>
              <button className="w-full bg-white text-indigo-700 py-3 rounded-lg font-semibold">Subscribe (Stripe)</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-gray-500 text-sm">
        Built for production. Modular. Event-driven. Secure by design. Ready for Vercel.
      </footer>
    </div>
  )
}