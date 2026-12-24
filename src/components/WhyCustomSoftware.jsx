import { servicesMap } from '@/data/servicesData';
import { SparkMark } from '@/components/SparkMotif';
import WhyCustomSoftwareCarousel from '@/components/WhyCustomSoftwareCarousel';

export default function WhyCustomSoftware() {
  const customService = servicesMap['custom-software-development'];
  const items = (customService?.challenges || []).slice(0, 3).map((item) => ({
    title: item.title,
    solution: item.solution || '',
  }));

  return (
    <section className="py-12 md:py-16 px-5 sm:px-6 md:px-12 bg-ink bg-grain text-white border-b border-line-dark">
      <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left editorial statement (sticky on desktop) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
          <div className="inline-flex items-center gap-2 type-mono-label text-sage-soft">
            <SparkMark className="w-3.5 h-3.5 shrink-0" />
            <span>Why Custom Software</span>
          </div>

          <h2 className="type-h1 text-white">
            Stop forcing your team to fit{' '}
            <span className="text-spark-gradient-dark">someone else&apos;s software.</span>
          </h2>

          <div className="rule-spark" aria-hidden="true" />

          <p className="type-body text-ink-muted">
            When every department tracks quotes, stock, and GST bills in different tools, growth
            turns into manual copy-pasting. Custom workflows remove the busywork without per-seat
            rent.
          </p>
        </div>

        {/* Right single-problem auto-advancing carousel */}
        <div className="lg:col-span-7">
          <WhyCustomSoftwareCarousel items={items} />
        </div>
      </div>
    </section>
  );
}
