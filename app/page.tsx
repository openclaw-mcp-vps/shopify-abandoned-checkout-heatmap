export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Shopify Checkout Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          See Exactly Where Customers{" "}
          <span className="text-[#58a6ff]">Abandon Your Checkout</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Checkout Heatmap injects a lightweight tracker into your Shopify checkout and renders live visual overlays of clicks, scrolls, and drop-off points — so you can fix revenue leaks fast.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Free Trial — $19/mo
        </a>
        <p className="mt-3 text-xs text-[#8b949e]">No credit card required for 7-day trial. Cancel anytime.</p>

        {/* Fake heatmap preview */}
        <div className="mt-14 rounded-xl border border-[#30363d] overflow-hidden bg-[#161b22] p-4">
          <div className="text-xs text-[#8b949e] text-left mb-3 font-mono">checkout.myshopify.com/checkouts/step=contact_information</div>
          <div className="relative w-full h-48 bg-[#0d1117] rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full max-w-xs space-y-2 px-4">
                <div className="h-3 bg-[#21262d] rounded w-1/3"></div>
                <div className="h-8 bg-[#21262d] rounded"></div>
                <div className="h-3 bg-[#21262d] rounded w-1/4 mt-2"></div>
                <div className="h-8 bg-[#21262d] rounded"></div>
                <div className="h-8 bg-[#58a6ff]/30 rounded mt-3"></div>
              </div>
            </div>
            {/* Heatmap blobs */}
            <div className="absolute top-10 left-1/2 -translate-x-4 w-16 h-16 bg-red-500/40 rounded-full blur-xl"></div>
            <div className="absolute top-24 left-1/2 translate-x-2 w-10 h-10 bg-orange-400/30 rounded-full blur-lg"></div>
            <div className="absolute bottom-8 left-1/2 -translate-x-8 w-20 h-8 bg-yellow-400/20 rounded-full blur-lg"></div>
          </div>
          <p className="text-xs text-[#8b949e] mt-3 text-center">68% of users abandon at the email field — live heatmap data</p>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff]/40 rounded-xl bg-[#161b22] p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">/month per store</div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 text-left mb-8">
            {[
              "Unlimited heatmap recordings",
              "Click & scroll tracking",
              "Step-by-step abandonment funnel",
              "Shopify App Bridge integration",
              "Email drop-off alerts",
              "7-day free trial"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started Free
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "How does the checkout tracking work?",
              a: "After installing the Shopify app, a lightweight script is automatically injected into your checkout pages. It captures mouse movements, clicks, and scroll depth without slowing down your store."
            },
            {
              q: "Does it work with Shopify's new checkout extensibility?",
              a: "Yes. The tracker is compatible with both legacy and new Shopify checkout extensibility, including checkout UI extensions and post-purchase pages."
            },
            {
              q: "Is customer data stored securely?",
              a: "All interaction data is anonymized — no PII is ever stored. Data is encrypted in transit and at rest, and you can delete your data at any time from the dashboard."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Checkout Heatmap. Built for Shopify merchants.
      </footer>
    </main>
  );
}
