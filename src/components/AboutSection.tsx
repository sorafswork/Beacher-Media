import { Compass, Cpu, Palette } from 'lucide-react';
import { ABOUT_METRICS } from '../data/agencyData';

const AGENCY_DISCIPLINES = [
  {
    icon: Compass,
    title: 'Strategic Clarity',
    text: 'Market research, customer journey mapping, and positioning that turns scattered marketing into a unified growth plan.',
  },
  {
    icon: Palette,
    title: 'Creative Execution',
    text: 'Designers, filmmakers, and storytellers building distinct brand visuals, social content, and commercial video.',
  },
  {
    icon: Cpu,
    title: 'Digital Engineering',
    text: 'Fast websites, search visibility, paid acquisition, and direct WhatsApp funnels built for measurable conversion.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-[#F5F5F5] py-16 sm:py-20 lg:py-24 border-y border-zinc-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Column: Agency Vision & Copy */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#6D28D9]">
              02 <span aria-hidden="true" className="mx-1.5 text-zinc-400">·</span> About Us
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]"
              style={{ textWrap: 'balance' }}
            >
              A Creative Team. A Powerful Vision.
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-600">
              Beacher Media Works is a creative digital marketing agency combining strategy,
              creativity and technology to build stronger brands and meaningful digital experiences.
            </p>
          </div>

          {/* Right Column: Claim-to-Proof Metrics */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ABOUT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl bg-white p-6 sm:p-7 border border-zinc-200 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-lg bg-[#F3E8FF] px-3 py-1 font-display text-3xl sm:text-4xl font-bold text-[#6D28D9] tabular-nums">
                    {metric.value}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#18181B]">
                    {metric.label}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How Strategy, Creativity & Technology Come Together */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 border-t border-zinc-200 pt-10">
          {AGENCY_DISCIPLINES.map((discipline) => {
            const Icon = discipline.icon;
            return (
              <div
                key={discipline.title}
                className="rounded-xl bg-white p-6 border border-zinc-200"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3E8FF] text-[#6D28D9]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#18181B]">
                  {discipline.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{discipline.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
