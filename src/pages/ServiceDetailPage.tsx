import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Plus, Minus, Phone } from 'lucide-react';
import { COMPANY_INFO, SERVICES, type ServiceItem } from '../data/siteData';
import {
  ServiceLineIcon,
  CraneBlueprintDiagram,
  IsometricSiteGraphic,
  CraneRotationDial,
  IndustrialImage,
} from '../components/Graphics';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (path: string, preselectService?: string) => void;
}

/**
 * Renders each of the 8 dedicated service pages with genuinely distinct
 * editorial header & layout variations while maintaining cohesive brand DNA.
 */
export function ServiceDetailPage({ service, onNavigate }: ServiceDetailPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const relatedServices = SERVICES.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );

  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] text-[#021202]">
      {/* DISTINCTIVE HERO VARIATIONS ACROSS THE 8 SERVICES */}
      {renderServiceHero(service, onNavigate)}

      {/* INTRODUCTION & STRUCTURAL OVERVIEW */}
      <section className="py-16 lg:py-24 border-b border-[#021202]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-3 text-[#717744] mb-4">
                <ServiceLineIcon type={service.icon} className="w-7 h-7" />
                <span className="font-mono text-xs tabular-nums">
                  Service {service.index} · Operational Overview
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#021202]">
                {service.introLead}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base sm:text-lg text-[#021202]/80 leading-relaxed">
                {service.introBody}
              </p>
              <div className="pt-4 border-t border-[#021202]/12 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#021202]/70">
                  Need help sizing equipment for this application?
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/request-quote', service.pageTitle)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#99120B] hover:text-[#021202] transition-colors"
                >
                  <span>Request a Quote for {service.pageTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TYPICAL APPLICATIONS (LAYOUT ADAPTED BY SERVICE INDEX) */}
      <section
        className={`py-16 lg:py-24 border-b ${
          Number(service.index) % 2 === 0
            ? 'bg-[#021202] text-[#EFF1ED] border-[#717744]/30'
            : 'bg-[#BCBD8B]/20 text-[#021202] border-[#021202]/10'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p
                className={`font-mono text-xs mb-3 ${
                  Number(service.index) % 2 === 0 ? 'text-[#BCBD8B]' : 'text-[#717744]'
                }`}
              >
                Typical Applications
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Where this lifting capability applies
              </h2>
            </div>
            <p
              className={`text-sm max-w-md ${
                Number(service.index) % 2 === 0 ? 'text-[#EFF1ED]/70' : 'text-[#021202]/70'
              }`}
            >
              Practical project scopes coordinated with contractors, plant managers, and engineering teams.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 border-t border-l ${
              Number(service.index) % 2 === 0
                ? 'border-[#717744]/35'
                : 'border-[#021202]/15'
            }`}
          >
            {service.typicalApplications.map((app, idx) => (
              <div
                key={app.title}
                className={`p-7 sm:p-9 border-r border-b ${
                  Number(service.index) % 2 === 0
                    ? 'border-[#717744]/35'
                    : 'border-[#021202]/15 bg-[#EFF1ED]/60'
                }`}
              >
                <span
                  className={`font-mono text-xs tabular-nums ${
                    Number(service.index) % 2 === 0 ? 'text-[#BCBD8B]' : 'text-[#99120B]'
                  }`}
                >
                  0{idx + 1}.
                </span>
                <h3 className="mt-3 text-xl font-bold">{app.title}</h3>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    Number(service.index) % 2 === 0 ? 'text-[#EFF1ED]/75' : 'text-[#021202]/75'
                  }`}
                >
                  {app.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT REQUIREMENTS & TECHNICAL GRAPHIC */}
      <section className="py-16 lg:py-24 bg-[#EFF1ED] border-b border-[#021202]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-[#717744] mb-3">
                Pre-Lift Preparation
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#021202]">
                Project requirements reviewed before mobilization
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#021202]/75 leading-relaxed">
                Confirming these core project details during enquiry ensures the crane class, rigging gear, and setup position align cleanly with your site.
              </p>

              <div className="mt-8 border border-[#021202]/12 bg-white p-5">
                {Number(service.index) % 2 === 1 ? (
                  <CraneBlueprintDiagram variant="light" className="w-full h-auto" />
                ) : (
                  <IsometricSiteGraphic className="w-full h-auto" />
                )}
              </div>
            </div>

            <div className="lg:col-span-6 divide-y divide-[#021202]/15 border-t border-b border-[#021202]/15">
              {service.projectRequirements.map((req, idx) => (
                <div key={req.label} className="py-6 grid grid-cols-12 gap-4">
                  <span className="col-span-2 font-mono text-xs text-[#717744] tabular-nums pt-0.5">
                    R0{idx + 1}
                  </span>
                  <div className="col-span-10">
                    <h3 className="text-lg font-bold text-[#021202]">{req.label}</h3>
                    <p className="mt-2 text-sm text-[#021202]/75 leading-relaxed">
                      {req.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE-SPECIFIC FAQS */}
      <section className="py-16 lg:py-20 bg-[#EFF1ED] border-b border-[#021202]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#717744] mb-2">Service FAQs</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#021202]">
              Common questions about {service.pageTitle.toLowerCase()}
            </h2>
          </div>
          <div className="lg:col-span-8 divide-y divide-[#021202]/15 border-t border-b border-[#021202]/15">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base font-semibold text-[#021202]">
                      {faq.question}
                    </span>
                    <span className="w-8 h-8 flex items-center justify-center border border-[#021202]/20 shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm sm:text-base text-[#021202]/75 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="py-16 lg:py-20 bg-[#EFF1ED] border-b border-[#021202]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs text-[#717744] mb-2">Related Capabilities</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#021202]">
                Complementary lifting services
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="text-xs font-mono text-[#021202] underline hover:text-[#99120B]"
            >
              All 08 Services
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onNavigate(`/services/${rel.slug}`)}
                className="group text-left bg-white border border-[#021202]/12 hover:border-[#021202] transition-colors flex flex-col justify-between"
              >
                <IndustrialImage
                  src={rel.image}
                  alt={rel.imageAlt}
                  objectPosition={rel.imagePosition}
                  scrim="subtle"
                  className="aspect-[16/10] w-full"
                  imgClassName="group-hover:scale-105"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-mono text-[#717744]">
                    <span className="tabular-nums">{rel.index}.</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:text-[#99120B]" />
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold text-[#021202]">
                    {rel.pageTitle}
                  </h3>
                  <p className="mt-2 text-sm text-[#021202]/70 leading-relaxed">
                    {rel.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* TAILORED SERVICE ENQUIRY CTA */}
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#BCBD8B] mb-3">
              Ready to Schedule
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#EFF1ED]">
              Discuss your {service.pageTitle.toLowerCase()} requirements with our team.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#EFF1ED]/75">
              Submit load weights, site location, and target lifting dates for a tailored crane rental recommendation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/request-quote', service.pageTitle)}
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors whitespace-nowrap"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-4 border border-[#717744] text-[#EFF1ED] text-sm font-medium hover:bg-[#717744]/20 transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#BCBD8B]" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * Provides genuine structural hero diversity across all 8 service pages.
 */
function renderServiceHero(
  service: ServiceItem,
  onNavigate: (path: string, preselectService?: string) => void
) {
  switch (service.layoutVariant) {
    case 'blueprint-band':
    case 'precision-ledger':
      return (
        <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/30">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
            <div className="flex items-center gap-2 text-xs font-mono text-[#BCBD8B] mb-6">
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="hover:text-[#EFF1ED]"
              >
                Services
              </button>
              <span>/</span>
              <span className="tabular-nums">{service.index}</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
              <div className="lg:col-span-8">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
                  {service.pageTitle}
                </h1>
              </div>
              <div className="lg:col-span-4">
                <p className="text-base text-[#EFF1ED]/80 leading-relaxed">
                  {service.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/request-quote', service.pageTitle)}
                  className="mt-6 inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors"
                >
                  <span>Request Service Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <IndustrialImage
              src={service.image}
              alt={service.imageAlt}
              objectPosition={service.imagePosition}
              scrim="subtle"
              className="aspect-[21/9] w-full border border-[#717744]/40"
            />
          </div>
        </section>
      );

    case 'panoramic-civil':
    case 'monolith-header':
      return (
        <section className="relative bg-[#021202] text-[#EFF1ED] min-h-[540px] flex items-end overflow-hidden border-b border-[#717744]/30">
          <div className="absolute inset-0">
            <img
              src={service.image}
              alt={service.imageAlt}
              referrerPolicy="no-referrer"
              style={{ objectPosition: service.imagePosition }}
              className="w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#021202] via-[#021202]/65 to-[#021202]/30" />
          </div>
          <div className="relative z-10 max-w-[1380px] mx-auto w-full px-5 sm:px-8 py-16 lg:py-24">
            <div className="max-w-3xl">
              <p className="font-mono text-xs text-[#BCBD8B] mb-4 tabular-nums">
                Services / {service.index} · Crane Rental Capability
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
                {service.pageTitle}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#EFF1ED]/85 leading-relaxed max-w-2xl">
                {service.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/request-quote', service.pageTitle)}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors"
                >
                  <span>Enquire About This Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/equipment')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#BCBD8B]/45 text-[#EFF1ED] text-sm font-semibold hover:bg-[#717744]/25 transition-colors"
                >
                  <span>View Equipment Options</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      );

    case 'architectural-frame':
    case 'factory-grid':
      return (
        <section className="bg-[#BCBD8B]/25 border-b border-[#021202]/12">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <IndustrialImage
                  src={service.image}
                  alt={service.imageAlt}
                  objectPosition={service.imagePosition}
                  scrim="none"
                  className="aspect-[4/3] w-full border border-[#021202]/15"
                />
              </div>
              <div className="lg:col-span-6 order-1 lg:order-2">
                <p className="font-mono text-xs text-[#717744] mb-4 tabular-nums">
                  Services / {service.index}
                </p>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-[#021202]">
                  {service.pageTitle}
                </h1>
                <p className="mt-5 text-base sm:text-lg text-[#021202]/75 leading-relaxed">
                  {service.summary}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/request-quote', service.pageTitle)}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#021202]/25 text-[#021202] text-sm font-semibold hover:border-[#021202] transition-colors"
                  >
                    <span>Speak With Dispatch</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      );

    default:
      // 'diagonal-split' & 'staggered-editorial'
      return (
        <section className="relative bg-[#021202] text-[#EFF1ED] overflow-hidden border-b border-[#717744]/30">
          <div className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 opacity-40 hidden lg:block">
            <CraneRotationDial className="w-full h-full" />
          </div>
          <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 px-5 sm:px-8 py-16 lg:py-24 flex flex-col justify-center">
              <p className="font-mono text-xs text-[#BCBD8B] mb-4 tabular-nums">
                Services / {service.index} · Heavy Lifting
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.06] text-[#EFF1ED]">
                {service.pageTitle}
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#EFF1ED]/80 leading-relaxed max-w-xl">
                {service.summary}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/request-quote', service.pageTitle)}
                  className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors"
                >
                  <span>Get a Project Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/projects')}
                  className="inline-flex items-center gap-2 px-6 py-4 border border-[#717744] text-[#EFF1ED] text-sm font-semibold hover:bg-[#717744]/20 transition-colors"
                >
                  <span>View Related Work</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 min-h-[340px]">
              <IndustrialImage
                src={service.image}
                alt={service.imageAlt}
                objectPosition={service.imagePosition}
                scrim="left"
                className="w-full h-full"
              />
            </div>
          </div>
        </section>
      );
  }
}
