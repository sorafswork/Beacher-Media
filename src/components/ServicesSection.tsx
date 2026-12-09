import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Check,
  Code2,
  Film,
  Megaphone,
  MessageCircle,
  Palette,
  PenTool,
  Search,
  Share2,
  Target,
  type LucideIcon,
} from 'lucide-react';
import {
  SERVICES_LIST,
  type ServiceCategory,
  type ServiceItem,
} from '../data/agencyData';

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, LucideIcon> = {
  'social-media-management': Share2,
  'digital-advertising': Megaphone,
  'branding-creative-design': Palette,
  'content-creation-marketing': PenTool,
  'video-production-editing': Film,
  'seo-online-visibility': Search,
  'website-development': Code2,
  'lead-generation': Target,
  'performance-marketing': BarChart3,
  'whatsapp-marketing': MessageCircle,
};

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services (10)' },
  { id: 'brand', label: 'Brand & Creative' },
  { id: 'performance', label: 'Performance & Ads' },
  { id: 'digital', label: 'Digital & Direct' },
];

export function ServicesSection({ onSelectServiceForContact }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [expandedServiceId, setExpandedServiceId] = useState<string>(SERVICES_LIST[0].id);

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((service) => service.category === activeCategory);

  const activeServiceDetail: ServiceItem =
    visibleServices.find((item) => item.id === expandedServiceId) ?? visibleServices[0];

  return (
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#6D28D9]">
              03 <span aria-hidden="true" className="mx-1.5 text-zinc-400">·</span> Services
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]"
              style={{ textWrap: 'balance' }}
            >
              Everything Your Brand Needs to Grow.
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter services by discipline"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F5F5F5] p-1.5 border border-zinc-200/80"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => {
                    setActiveCategory(tab.id);
                    const firstInFilter =
                      tab.id === 'all'
                        ? SERVICES_LIST[0]
                        : SERVICES_LIST.find((s) => s.category === tab.id);
                    if (firstInFilter) {
                      setExpandedServiceId(firstInFilter.id);
                    }
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                    isSelected
                      ? 'bg-[#6D28D9] text-white'
                      : 'text-zinc-600 hover:text-[#18181B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content: Interactive 10-Service Grid + Active Service Scope Inspector */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Services List / Grid (Left 8 cols) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {visibleServices.map((service) => {
              const Icon = SERVICE_ICONS[service.id] ?? Share2;
              const isSelected = activeServiceDetail.id === service.id;

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setExpandedServiceId(service.id)}
                  className={`group text-left rounded-xl p-5 border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                    isSelected
                      ? 'bg-[#F3E8FF]/65 border-[#6D28D9]'
                      : 'bg-white border-zinc-200 hover:bg-[#F5F5F5]/70 hover:border-zinc-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-150 shrink-0 ${
                        isSelected
                          ? 'bg-[#6D28D9] text-white'
                          : 'bg-[#F3E8FF] text-[#6D28D9] group-hover:bg-[#6D28D9] group-hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-xs font-semibold text-zinc-400 tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#18181B]">
                    {service.title}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 line-clamp-2">
                    {service.summary}
                  </p>

                  <div className="mt-4 flex items-center justify-between text-xs font-medium text-zinc-500">
                    <span>{service.categoryLabel}</span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold transition-colors ${
                        isSelected ? 'text-[#6D28D9]' : 'text-zinc-700 group-hover:text-[#6D28D9]'
                      }`}
                    >
                      Scope
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sticky Service Scope Detail Panel (Right 4 cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-2xl bg-[#F5F5F5] p-6 sm:p-7 border border-zinc-200">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-500">
              <span>Service {activeServiceDetail.number}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#6D28D9] font-semibold">
                {activeServiceDetail.categoryLabel}
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold text-[#18181B]">
              {activeServiceDetail.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              {activeServiceDetail.summary}
            </p>

            <div className="mt-6 border-t border-zinc-200 pt-5">
              <p className="text-xs font-semibold text-[#18181B]">Key Deliverables</p>
              <ul className="mt-3 space-y-2.5">
                {activeServiceDetail.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-zinc-700">
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#F3E8FF] text-[#6D28D9] shrink-0">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl bg-white p-4 border border-zinc-200">
              <p className="text-xs font-semibold text-zinc-500">Expected Impact</p>
              <p className="mt-1 text-sm font-medium text-[#18181B]">
                {activeServiceDetail.outcome}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectServiceForContact(activeServiceDetail.title)}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#6D28D9] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#5B21B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2 cursor-pointer"
            >
              Start {activeServiceDetail.title}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
