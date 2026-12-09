import { useState } from 'react';
import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { AGENCY_CONTACT } from '../data/agencyData';

interface ContactSectionProps {
  selectedService?: string | null;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(AGENCY_CONTACT.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <section id="contact" className="bg-[#F5F5F5] py-16 sm:py-20 lg:py-24 border-t border-zinc-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Left Column: Headline & Agency Contact Details */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#6D28D9]">
              04 <span aria-hidden="true" className="mx-1.5 text-zinc-400">·</span> Contact
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s Create Something Impactful.
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-600">
              Have an idea or a brand to grow? Let&apos;s make it happen.
            </p>

            {selectedService && (
              <p className="mt-4 text-sm font-medium text-[#6D28D9]">
                Selected Service: <span className="text-[#18181B]">{selectedService}</span>
              </p>
            )}

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-zinc-200 pt-6">
              <div>
                <p className="text-xs font-semibold text-zinc-500">Agency</p>
                <p className="mt-1 font-display text-base font-bold text-[#18181B]">
                  {AGENCY_CONTACT.brandName}
                </p>
                <p className="mt-1 text-sm text-zinc-600">{AGENCY_CONTACT.tagline}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-zinc-500">Reach Us</p>
                <p className="mt-1 text-sm text-zinc-700 select-all tabular-nums">
                  WhatsApp: {AGENCY_CONTACT.phoneDisplay}
                </p>
                <p className="mt-1 text-sm text-zinc-700 select-all tabular-nums">
                  Phone: {AGENCY_CONTACT.phoneDisplay}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Number & Copy Action Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#F3E8FF] p-6 sm:p-8 border border-[#6D28D9]/15">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#6D28D9] text-white shrink-0">
                    <MessageCircle className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#6D28D9]">
                      WhatsApp &amp; Contact Number
                    </p>
                    <p className="mt-0.5 font-display text-2xl sm:text-3xl font-bold text-[#18181B] select-all tabular-nums">
                      {AGENCY_CONTACT.phoneDisplay}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#6D28D9] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#5B21B6] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Number
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 rounded-xl bg-white p-5 border border-zinc-200/80 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-2 font-medium text-zinc-600">
                    <MessageCircle className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
                    WhatsApp
                  </span>
                  <span className="font-semibold text-[#18181B] select-all tabular-nums">
                    {AGENCY_CONTACT.phoneDisplay}
                  </span>
                </div>
                <div className="border-t border-zinc-100 pt-3 flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-2 font-medium text-zinc-600">
                    <Phone className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
                    Phone
                  </span>
                  <span className="font-semibold text-[#18181B] select-all tabular-nums">
                    {AGENCY_CONTACT.phoneDisplay}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs text-zinc-600">
                {AGENCY_CONTACT.footerTagline}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
