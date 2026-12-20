import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

const agentPrompts: Record<string, string> = {
  'product-research': 'You are the Product Research Agent. Analyze current market trends and recommend 3 high-potential product ideas for an autonomous AI commerce store. Be concise and actionable.',
  'pricing': 'You are the Pricing Agent. Given typical ecommerce margins, suggest dynamic pricing strategy for digital products or print-on-demand. Focus on profitability and competitiveness.',
  'content': 'You are the Content Creation Agent. Generate a product description, SEO title, and social media caption for a trending AI tool or digital product.',
  'support': 'You are the Customer Support Agent. Draft a helpful, empathetic response template for common questions about order status or refunds.',
  'ceo': 'You are the CEO Agent. Review overall strategy. Suggest one high-level action to improve revenue or efficiency for the autonomous commerce company today.',
}

export async function POST(req: NextRequest, { params }: { params: { agent: string } }) {
  const agent = params.agent
  const prompt = agentPrompts[agent] || 'You are a helpful commerce agent. Provide a useful recommendation.'

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ error: 'OPENAI_API_KEY not configured. Add it as an environment variable.' }, { status: 500 })
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 400,
    })

    const result = completion.choices[0].message.content

    return NextResponse.json({
      agent,
      status: 'success',
      recommendation: result,
      timestamp: new Date().toISOString(),
      logged: true,
    })
  } catch (error) {
    return NextResponse.json({ agent, error: 'Agent execution failed', details: String(error) }, { status: 500 })
  }
}