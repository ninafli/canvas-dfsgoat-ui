export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <h2 className="text-5xl font-bold">Pricing</h2>
      <div className="mt-10 grid md:grid-cols-3 gap-8">
        <div className="rounded-2xl bg-gray-100 text-black p-6">
          <h3 className="text-2xl font-semibold">General Ticket Sales</h3>
          <div className="mt-4 border-t border-black/50 pt-4">
            <div className="text-lg font-bold">Single-Day Tickets</div>
            <div className="mt-6">
              <span className="inline-flex items-center rounded-full bg-[color:var(--bg)] px-6 py-2 text-white text-lg font-bold">$160</span>
            </div>
            <p className="mt-4 text-black/70 text-sm">inclusive of booking fee and local taxes</p>
          </div>
        </div>
        <div className="rounded-2xl bg-gray-100 text-black p-6">
          <h3 className="text-2xl font-semibold">General Ticket Sales</h3>
          <div className="mt-4 border-t border-black/50 pt-4">
            <div className="text-lg font-bold">Three-Day Tickets</div>
            <div className="mt-6">
              <span className="inline-flex items-center rounded-full bg-[color:var(--bg)] px-6 py-2 text-white text-lg font-bold">$300</span>
            </div>
            <p className="mt-4 text-black/70 text-sm">inclusive of booking fee and local taxes</p>
          </div>
        </div>
        <div className="rounded-2xl bg-gray-100 text-black p-6">
          <h3 className="text-2xl font-semibold">Advance Ticket Sales</h3>
          <div className="mt-4 border-t border-black/50 pt-4">
            <div className="text-lg font-bold">Three-Day Tickets</div>
            <div className="mt-6">
              <span className="inline-flex items-center rounded-full bg-[color:var(--bg)] px-6 py-2 text-white text-lg font-bold">$280</span>
            </div>
            <p className="mt-4 text-black/70 text-sm">inclusive of booking fee and local taxes</p>
          </div>
        </div>
      </div>
      <p className="mt-6 text-white/80 text-sm">*Personal Assistant tickets available at a discounted price.</p>
    </section>
  );
}
