'use client';

export default function SocialProof() {
  const industries = [
    'ERPNEXT OPERATIONS',
    'TALLY ERP SYNC',
    'AI CURRICULUM PLANNER',
    'LEAD FOLLOW-UP CRM',
    'SEO E-COMMERCE',
    'CLOUD INFRASTRUCTURE',
    'MOBILE FIELD APPS',
  ];

  return (
    <section className="py-14 px-5 sm:px-6 border-y border-[#dbe6f5] relative overflow-hidden bg-[#eef4fb]">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center relative z-10">
        <p className="text-xs uppercase font-bold tracking-[0.2em] text-[#0a5bbe]/70 mb-8 text-center">
          Proven Delivery Across Core Business Systems
        </p>

        {/* Marquee Wrapper with soft fade masks */}
        <div
          className="w-full relative flex overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
          }}
        >
          <div className="flex whitespace-nowrap animate-scroll gap-16 items-center w-max">
            {[...industries, ...industries, ...industries].map((item, i) => (
              <div
                key={i}
                className="text-[#0f1b33]/30 text-2xl md:text-3xl font-extrabold tracking-tight hover:text-[#0a5bbe] transition-colors cursor-default select-none font-sans"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
