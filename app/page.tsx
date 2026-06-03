export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For AI product teams
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Split Test Your Prompts Across{' '}
          <span className="text-[#58a6ff]">Every AI Model</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Run the same prompt across GPT-4, Claude, and Gemini simultaneously. Compare cost per quality unit and track ROI — stop guessing which model is worth your budget.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Saving on AI Costs
        </a>
        <p className="text-sm text-[#8b949e] mt-3">$29/mo · Cancel anytime</p>
      </section>

      {/* Stats row */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { value: '3x', label: 'Models compared in parallel' },
          { value: '40%', label: 'Avg. cost reduction found' },
          { value: '< 5s', label: 'Time to first comparison' },
        ].map((s) => (
          <div key={s.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 text-center">
            <div className="text-2xl font-bold text-[#58a6ff] mb-1">{s.value}</div>
            <div className="text-sm text-[#8b949e]">{s.label}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto">
          <div className="text-[#58a6ff] font-semibold mb-1">Pro</div>
          <div className="text-4xl font-bold text-white mb-1">$29<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to optimize AI spend</p>
          <ul className="space-y-3 mb-8">
            {[
              'Parallel calls to GPT-4, Claude & Gemini',
              'Cost per quality unit dashboard',
              'ROI tracking & monthly reports',
              'Unlimited prompt experiments',
              'API access for CI/CD pipelines',
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Which AI models are supported?',
              a: 'We currently support OpenAI GPT-4 and GPT-3.5, Anthropic Claude 3 (Opus, Sonnet, Haiku), and Google Gemini Pro. More models are added regularly.',
            },
            {
              q: 'Do I need my own API keys?',
              a: 'Yes — you bring your own API keys for each provider. This keeps your data private and ensures you pay providers directly at their standard rates.',
            },
            {
              q: 'How is "quality" measured?',
              a: 'Quality scores are computed using a combination of automated metrics (BLEU, semantic similarity) and optional human ratings you provide. You can also define custom rubrics.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} AI Prompt Model Cost Splitter. All rights reserved.
      </footer>
    </main>
  )
}
