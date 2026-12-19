import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import Icon from '@/components/Icon';

const ROWS = [
  {
    aspect: 'Licensing model',
    owned: 'One-time project build; zero per-user seat fees',
    rented: 'Recurring monthly fee that climbs with every hire',
  },
  {
    aspect: 'Source code & data',
    owned: 'Lives in your own Git repo and cloud account',
    rented: 'Locked inside the vendor’s servers and format',
  },
  {
    aspect: 'Indian workflows & Tally',
    owned: 'Custom GST billing, Tally sync, and regional rules',
    rented: 'Workarounds, exports, and manual CSV re-typing',
  },
  {
    aspect: 'Feature changes',
    owned: 'Add the exact report or approval flow you need',
    rented: 'Wait on a generic roadmap built for other markets',
  },
  {
    aspect: 'If you stop the contract',
    owned: 'Your software keeps running; hand it to any engineer',
    rented: 'Lose access the day you stop paying the subscription',
  },
];

export default function OwnedVsRented() {
  return (
    <section className="section-pad bg-paper text-ink border-b border-line">
      <div className="container-page space-y-10">
        <SectionHeader
          eyebrow="Ownership Model"
          title="Owned software vs"
          highlight="rented SaaS"
          description="SaaS works well for standard email or chat. For core sales, stock, billing, and customer operations, owning your stack pays off quickly."
        />

        <Card variant="flat" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-line bg-mist">
                  <th className="py-4 px-6 type-mono-label text-slate-ink w-[24%]">Factor</th>
                  <th className="py-4 px-6 type-mono-label text-white bg-cobalt w-[38%]">
                    Owned Software (Atherminds)
                  </th>
                  <th className="py-4 px-6 type-mono-label text-slate-ink w-[38%]">
                    Per-Seat Rented SaaS
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, idx) => (
                  <tr
                    key={row.aspect}
                    className={idx === ROWS.length - 1 ? '' : 'border-b border-line'}
                  >
                    <th
                      scope="row"
                      className="py-4 px-6 text-sm font-bold text-ink align-top"
                    >
                      {row.aspect}
                    </th>
                    <td className="py-4 px-6 text-sm text-ink bg-cobalt-mist/45 align-top">
                      <span className="inline-flex items-start gap-2.5">
                        <Icon name="check_circle" className="text-cobalt text-base mt-0.5 shrink-0" />
                        <span className="font-medium">{row.owned}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-slate-ink align-top">
                      {row.rented}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </section>
  );
}
