pps/web/src/app/faq/page.tsx</path>
<parameter name="content">import Link from 'next/link';

const faqs = [
  {
    question: 'Ako aktivujem bota na svojom serveri?',
    answer:
      'Po zakúpení licencie nás kontaktuj na Discorde. My ti pošleme invite link, ktorý pridá bota na tvôj server a nastavíme všetko potrebné.',
  },
  {
    question: 'Môžem zrušiť mesačnú licenciu kedykoľvek?',
    answer:
      'Áno, mesačné licencie (Základný, Premium) môžeš zrušiť kedykoľvek. Prístup budeš mať do konca plateného obdobia.',
  },
  {
    question: 'Čo obsahuje licenciu Navždy?',
    answer:
      'Licencia Navždy je jednorazová platba 39€, ktorá ti dáva plné vlastníctvo bota. Zahŕňa všetko z Premium plánu bez mesačných poplatkov.',
  },
  {
    question: 'Ako funguje web dashboard?',
    answer:
      'Po aktivácii licencie dostaneš prístup na dashboard.codepro.sk, kde môžeš spravovať všetky nastavenia bota, ceny, kanály a moduly.',
  },
  {
    question: 'Podporujete viac jazykov?',
    answer:
      'Áno! Bot podporuje slovenčinu a angličtinu. Jazyk si môžeš zmeniť cez web dashboard alebo príkazom /nastavenia jazyk.',
  },
  {
    question: 'Môžem mať vlastného bota s mojím názvom?',
    answer:
      'Áno, s licenciou Premium alebo Navždy môžeš mať vlastného bota s tvojím názvom a profilovkou.',
  },
  {
    question: 'Ako riešite podporu?',
    answer:
      'Všetku podporu poskytujeme cez náš Discord server. Pre Premium a Navždy licencie máme VIP support s rýchlejšou odozvou.',
  },
  {
    question: 'Je možné presunúť bota na iný server?',
    answer:
      'Áno, bota môžeš kedykoľvek presunúť na iný Discord server. Stačí ho tam pozvať s rovnakými oprávneniami.',
  },
  {
    question: 'Čo ak nemám skúsenosti s nastavením?',
    answer:
      'Náš tím ti pomôže s kompletným nastavením. Poskytujeme aj dokumentáciu a video návody.',
  },
  {
    question: 'Aktualizujete bota pravidelne?',
    answer:
      'Áno, neustále pracujeme na vylepšeniach a nových funkciách. Všetky aktualizácie sú zadarmo pre všetky licence.',
  },
];

export default function FAQPage() {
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
            <Link href="/pricing" className="text-slate-300 hover:text-white transition-colors">
              Cenník
            </Link>
            <Link href="/docs" className="text-slate-300 hover:text-white transition-colors">
              Dokumentácia
            </Link>
          </nav>
        </div>
      </header>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-4">
              Často <span className="text-brand-gold">kladané otázky</span>
            </h1>
            <p className="text-xl text-slate-400">
              Odpovede na najčastejšie otázky o CodePRO RP systéme.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-slate-800 rounded-xl border border-slate-700 overflow-hidden"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                  <span className="text-lg font-semibold pr-4">{faq.question}</span>
                  <span className="flex-shrink-0 ml-4">
                    <svg
                      className="w-6 h-6 text-slate-400 group-open:rotate-180 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                </summary>
                <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-16 text-center">
            <p className="text-slate-400 mb-4">
              Nenašiel si odpoveď na svoju otázku?
            </p>
            <Link
              href="https://discord.gg/uMyKaenmzD"
              target="_blank"
              className="inline-block px-6 py-3 bg-[#5865F2] hover:bg-[#4752C4] text-white font-semibold rounded-lg transition-colors"
            >
              Opýtať sa na Discorde
            </Link>
          </div>
      </section>
    </div>
  );
}
