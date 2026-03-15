pps/web/src/app/pricing/page.tsx</path>
<parameter name="content">import Link from 'next/link';

const plans = [
  {
    name: 'BASIC',
    price: 'Zadarmo',
    description: 'Základný RP systém pre menšie servery',
    features: [
      'Plný RP systém',
      'Všetky moduly',
      'Zmena jazyka (SK/EN)',
      'Limit: 25 občianskych preukazov',
      'Základný ticket systém',
    ],
    cta: 'Aktivovať',
    popular: false,
  },
  {
    name: 'Základný',
    price: '4.99€',
    period: '/mesiac',
    description: 'Pre servery s väčšou komunitou',
    features: [
      'Všetko z BASIC',
      'Neobmedzené OP',
      'Zmena jazyka',
      'Zrušiteľné kedykoľvek',
      'Pokročilý ticket systém',
      'Web dashboard',
    ],
    cta: 'Kúpiť',
    popular: true,
  },
  {
    name: 'Premium',
    price: '9.99€',
    period: '/mesiac',
    description: 'Pre servery s vlastným brandingom',
    features: [
      'Všetko zo Základného',
      'Vlastný názov bota',
      'Vlastná profilovka',
      'Prioritná podpora',
      'API prístup',
      'Vlastné moduly',
    ],
    cta: 'Kúpiť',
    popular: false,
  },
  {
    name: 'Navždy',
    price: '39€',
    period: 'jednorazovo',
    description: 'Plné vlastníctvo navždy',
    features: [
      'Všetko z Premium',
      'Jednorazová platba',
      'Plné vlastníctvo',
      'Vlastný bot token',
      'Bez mesačných poplatkov',
      'VIP podpora',
    ],
    cta: 'Kúpiť',
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-primary/20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            <span className="text-white">CodePRO</span>{' '}
            <span className="text-brand-gold">RP</span>
          </Link>
          <nav className="flex gap-6">
            <Link href="/" className="text-slate-300 hover:text-white transition-colors">
              Domov
            </Link>
            <Link href="/docs" className="text-slate-300 hover:text-white transition-colors">
              Dokumentácia
            </Link>
            <Link href="/faq" className="text-slate-300 hover:text-white transition-colors">
              FAQ
            </Link>
          </nav>
        </div>
      </header>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-4">
              <span className="text-brand-gold">Cenník</span> licencií
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Vyber si ten správny plán pre svoj Discord server. 
              Všetky licencie obsahujú prístup k botovi a dashboardu.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-slate-800 rounded-2xl p-8 border ${
                  plan.popular
                    ? 'border-brand-gold transform scale-105'
                    : 'border-slate-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-gold text-slate-900 px-4 py-1 rounded-full text-sm font-semibold">
                    Populárne
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-brand-gold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-slate-400 ml-1">{plan.period}</span>
                  )}
                </div>
                <p className="text-slate-400 mb-6">{plan.description}</p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center text-slate-300">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="https://discord.gg/uMyKaenmzD"
                  target="_blank"
                  className={`block w-full py-3 rounded-lg font-semibold text-center transition-colors ${
                    plan.popular
                      ? 'bg-brand-gold hover:bg-yellow-500 text-slate-900'
                      : 'bg-primary hover:bg-primary-light text-white'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
      </section>

      {/* FAQ CTA */}
      <section className="py-16 bg-slate-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Máš otázky?</h2>
          <p className="text-slate-400 mb-8">
            Pozri si často kladené otázky alebo nás kontaktuj na Discorde.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/faq"
              className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="https://discord.gg/uMyKaenmzD"
              target="_blank"
              className="px-6 py-3 bg-[#5865F2] hover:bg-[#4752C4] rounded-lg font-semibold transition-colors"
            >
              Discord Support
            </Link>
          </div>
      </section>
    </div>
  );
}
