import Image from 'next/image';
import { TEAM_MEMBERS } from '@/data/team';
import Icon from '@/components/Icon';
import Card from '@/components/ui/Card';
import SectionHeader from '@/components/ui/SectionHeader';

const WHY_ATHERMINDS = [
  {
    icon: 'engineering',
    title: 'Direct engineer access',
    desc: 'Speak directly with the engineers scoping, building, and deploying your system.',
  },
  {
    icon: 'code',
    title: 'You own your code',
    desc: 'Full Git repository and deliverables handed over with zero per-seat SaaS rent.',
  },
  {
    icon: 'cloud_done',
    title: 'You own your cloud',
    desc: 'Hosted directly in your own AWS, Google Cloud, or server account with daily backups.',
  },
];

export default function TrustAndTeam() {
  const publishedTeam = TEAM_MEMBERS.filter((m) => m.published && m.name);

  return (
    <section className="section-pad bg-paper text-ink border-b border-line">
      <div className="container-page space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WHY_ATHERMINDS.map((item) => (
            <Card key={item.title} variant="flat" className="p-6 space-y-3">
              <span className="w-10 h-10 rounded-[10px] bg-sage-mist text-sage-deep flex items-center justify-center">
                <Icon name={item.icon} className="text-lg" />
              </span>
              <h3 className="text-base font-bold text-ink">{item.title}</h3>
              <p className="type-small text-slate-ink">{item.desc}</p>
            </Card>
          ))}
        </div>

        {/* Renders team bio grid only once real entries are published in src/data/team.js */}
        {publishedTeam.length > 0 && (
          <div className="space-y-8 pt-4 border-t border-line">
            <SectionHeader
              eyebrow="Who Builds Your Software"
              title="Engineers you can"
              highlight="talk to directly"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedTeam.map((member) => (
                <Card key={member.id} variant="elevated" className="p-6 space-y-4">
                  {member.photo && (
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border border-line bg-mist">
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-ink">{member.name}</h3>
                    {member.role && (
                      <p className="font-mono text-xs text-sage-deep uppercase tracking-wider">
                        {member.role}
                      </p>
                    )}
                    {member.bio && <p className="type-small text-slate-ink pt-1">{member.bio}</p>}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
