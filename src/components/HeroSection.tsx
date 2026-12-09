import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AGENCY_CONTACT, HERO_PILLARS } from '../data/agencyData';

interface HeroSectionProps {
  onExploreServices: () => void;
  onLetsTalk: () => void;
}

export function HeroSection({ onExploreServices, onLetsTalk }: HeroSectionProps) {
  const [activePillarId, setActivePillarId] = useState<'strategy' | 'creativity' | 'technology'>('strategy');
  const [logoError, setLogoError] = useState(false);

  const activePillar =
    HERO_PILLARS.find((pillar) => pillar.id === activePillarId) ?? HERO_PILLARS[0];

  return (
    <section id="home" className="bg-white pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Proposition */}
          <div className="flex flex-col justify-between lg:col-span-7 py-2">
            <div>
              <p className="text-sm font-medium text-[#6D28D9]">
                01 <span aria-hidden="true" className="mx-1.5 text-zinc-400">·</span>{' '}
                {AGENCY_CONTACT.tagline}
              </p>

              <h1
                className="mt-5 font-display font-bold tracking-tight text-[#18181B] leading-[1.06]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                We Build Brands.
                <br />
                <span className="text-[#6D28D9]">We Create Impact.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-zinc-600">
                Creative ideas, strategic marketing and digital solutions that help businesses stand
                out and grow.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onLetsTalk}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#6D28D9] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#5B21B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2 cursor-pointer"
                >
                  Let&apos;s Talk
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#18181B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#6D28D9] hover:text-[#6D28D9] hover:bg-[#F3E8FF]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2 cursor-pointer"
                >
                  Explore Services
                </button>
              </div>
            </div>

            {/* Quiet structural proof strip inside left column bottom */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-zinc-200 pt-7">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#18181B] tabular-nums">
                  50+
                </p>
                <p className="mt-1 text-sm text-zinc-600">Team Members</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#18181B] tabular-nums">
                  16+
                </p>
                <p className="mt-1 text-sm text-zinc-600">Years Experience</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#6D28D9] tabular-nums">
                  10
                </p>
                <p className="mt-1 text-sm text-zinc-600">Core Capabilities</p>
              </div>
            </div>
          </div>

          {/* Right Column: Brand Lockup & Interactive Agency Architecture */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-[#F3E8FF] p-5 sm:p-6 border border-[#6D28D9]/15">
              {/* Brand Showcase Frame on Pure White */}
              <div className="flex items-center justify-center rounded-xl bg-white p-6 sm:p-8 border border-zinc-200/80">
                {!logoError ? (
                  <img
                    src={AGENCY_CONTACT.logoPath}
                    alt="Beacher Media Works — From Your Passion to People's Hearts"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-44 sm:h-52 w-auto object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <span className="font-display text-4xl font-extrabold text-[#6D28D9]">
                      Beacher Media Works
                    </span>
                    <span className="mt-2 text-sm text-zinc-600">{AGENCY_CONTACT.tagline}</span>
                  </div>
                )}
              </div>

              {/* Interactive Discipline Switcher */}
              <div className="mt-5 rounded-xl bg-white p-5 border border-zinc-200/80">
                <div
                  role="tablist"
                  aria-label="Agency core pillars"
                  className="grid grid-cols-3 gap-1 rounded-lg bg-[#F5F5F5] p-1"
                >
                  {HERO_PILLARS.map((pillar) => {
                    const isActive = pillar.id === activePillarId;
                    return (
                      <button
                        key={pillar.id}
                        role="tab"
                        aria-selected={isActive}
                        type="button"
                        onClick={() => setActivePillarId(pillar.id)}
                        className={`rounded-md px-2.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                          isActive
                            ? 'bg-[#6D28D9] text-white'
                            : 'text-zinc-600 hover:text-[#18181B]'
                        }`}
                      >
                        {pillar.label}
                      </button>
                    );
                  })}
                </div>

                <div role="tabpanel" className="mt-4">
                  <h2 className="font-display text-lg font-bold text-[#18181B]">
                    {activePillar.headline}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {activePillar.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-zinc-100 pt-3 text-xs font-medium text-[#18181B]">
                    {activePillar.highlights.map((item) => (
                      <span key={item} className="inline-flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#6D28D9]" aria-hidden="true" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Number Display */}
              <div className="mt-4 flex items-center justify-between px-1 text-xs font-medium text-[#18181B]">
                <span className="text-zinc-700">WhatsApp &amp; Contact</span>
                <span className="font-semibold text-[#6D28D9] select-all tabular-nums">
                  {AGENCY_CONTACT.phoneDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
