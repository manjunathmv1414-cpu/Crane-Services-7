import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Clock,
  Plus,
  Minus,
  CheckCircle2,
  AlertCircle,
  Crosshair,
} from 'lucide-react';
import {
  COMPANY_INFO,
  IMAGES,
  SERVICES,
  EQUIPMENT_CATEGORIES,
  INDUSTRIES,
  PROCESS_STEPS,
  PROJECT_CATEGORIES,
  PROJECTS,
  WHY_CHOOSE_PILLARS,
  SAFETY_PRINCIPLES,
  HOME_FAQS,
  INSIGHTS,
  type ProjectCategory,
  type ProjectCase,
  type InsightArticle,
} from '../data/siteData';
import {
  ServiceLineIcon,
  EquipmentSilhouette,
  CraneBlueprintDiagram,
  IsometricSiteGraphic,
  CraneRotationDial,
  IndustrialImage,
} from '../components/Graphics';

interface PageNavProps {
  onNavigate: (path: string, preselectService?: string) => void;
}

/* ============================================================================
 * 1. ABOUT US PAGE
 * ==========================================================================*/
export function AboutPage({ onNavigate }: PageNavProps) {
  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] text-[#021202]">
      {/* Editorial Asymmetric Hero */}
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#BCBD8B] mb-4">About {COMPANY_INFO.name}</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06]">
                Discipline in planning. Precision on the hook.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#EFF1ED]/80 leading-relaxed">
                We provide professional crane rental and heavy lifting support built around clear communication, realistic technical review, and accountable site coordination.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Split Story & Isometric Blueprint */}
      <section className="py-16 lg:py-24 border-b border-[#021202]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs text-[#717744]">How We Work</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-[#021202]">
              An industrial lifting partner structured for contractors and plant teams.
            </h2>
            <p className="text-base text-[#021202]/80 leading-relaxed">
              Construction managers, infrastructure engineers, and industrial facility directors depend on lifting partners who listen closely to site constraints before recommending a machine. Our role goes beyond supplying cranes—we align load parameters, access logistics, and lift-day coordination with your operational schedule.
            </p>
            <p className="text-base text-[#021202]/75 leading-relaxed">
              Whether supporting a single-day industrial generator offload or multi-week structural erection across a commercial frame, we maintain straightforward communication from initial enquiry through final lift completion.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/request-quote')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/safety')}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#021202]/25 text-[#021202] text-sm font-semibold hover:border-[#021202] transition-colors"
              >
                <span>Our Safety Practices</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <IndustrialImage
              src={IMAGES.crawler}
              alt="Heavy lattice crawler crane operating on an infrastructure project corridor"
              objectPosition="center 45%"
              className="aspect-[16/10] w-full"
            />
            <div className="bg-[#BCBD8B]/20 border border-[#717744]/30 p-6 flex flex-col sm:flex-row items-center gap-6">
              <IsometricSiteGraphic className="w-48 h-auto shrink-0" />
              <div>
                <p className="font-mono text-xs text-[#717744]">Regional Operations</p>
                <p className="mt-1.5 text-sm text-[#021202]/80 leading-relaxed">
                  {COMPANY_INFO.location}. Serving regional construction corridors, industrial parks, logistics yards, and civil engineering zones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="py-16 lg:py-24 bg-[#021202] text-[#EFF1ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#BCBD8B] mb-3">Our Pillars</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Principles that guide every lifting assignment.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#717744]/35">
            {WHY_CHOOSE_PILLARS.map((item) => (
              <div key={item.index} className="p-8 border-r border-b border-[#717744]/35">
                <span className="font-mono text-xs text-[#BCBD8B] tabular-nums">{item.index}.</span>
                <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm text-[#EFF1ED]/75 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. OUR SERVICES OVERVIEW PAGE
 * ==========================================================================*/
export function ServicesOverviewPage({ onNavigate }: PageNavProps) {
  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] text-[#021202]">
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">Our Lifting Services</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] max-w-4xl">
            Eight specialized lifting capabilities under one coordinated team.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#EFF1ED]/75 max-w-2xl leading-relaxed">
            Explore our core heavy lifting and crane hire services across construction sites, manufacturing facilities, logistics yards, and civil engineering corridors.
          </p>
        </div>
      </section>

      {/* Alternating Editorial Service Index (Zero monotonous card grid) */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24 space-y-16 lg:space-y-20">
        {SERVICES.map((service, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <div
              key={service.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 border-b border-[#021202]/12 last:border-b-0 last:pb-0"
            >
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                <IndustrialImage
                  src={service.image}
                  alt={service.imageAlt}
                  objectPosition={service.imagePosition}
                  scrim="subtle"
                  className="aspect-[16/10] w-full"
                />
              </div>
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="flex items-center gap-3 text-[#717744] mb-3">
                  <ServiceLineIcon type={service.icon} className="w-7 h-7" />
                  <span className="font-mono text-xs tabular-nums">Service {service.index}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#021202]">
                  {service.pageTitle}
                </h2>
                <p className="mt-4 text-base text-[#021202]/80 leading-relaxed">
                  {service.introLead}
                </p>
                <p className="mt-3 text-sm text-[#021202]/70 leading-relaxed">
                  {service.summary}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/services/${service.slug}`)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#021202] text-[#EFF1ED] text-sm font-semibold hover:bg-[#99120B] transition-colors"
                  >
                    <span>Explore Service Page</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/request-quote', service.pageTitle)}
                    className="text-sm font-semibold text-[#021202] underline hover:text-[#99120B]"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

/* ============================================================================
 * 3. CRANE RENTAL SOLUTIONS PAGE
 * ==========================================================================*/
export function CraneRentalPage({ onNavigate }: PageNavProps) {
  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] text-[#021202]">
      <section className="relative bg-[#021202] text-[#EFF1ED] overflow-hidden border-b border-[#717744]/30">
        <div className="pointer-events-none absolute -right-24 top-8 w-96 h-96 opacity-40 hidden lg:block">
          <CraneRotationDial className="w-full h-full" />
        </div>
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#BCBD8B] mb-4">Crane Rental Solutions</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06]">
              Flexible crane hire aligned with your project schedule.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#EFF1ED]/80 leading-relaxed max-w-2xl">
              From single-shift heavy offloads to phased commercial construction and civil engineering programs, we configure crane rental arrangements around actual site timelines and lift charts.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/request-quote')}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors"
              >
                <span>Request Rental Availability</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/equipment')}
                className="inline-flex items-center gap-2 px-6 py-4 border border-[#717744] text-[#EFF1ED] text-sm font-semibold hover:bg-[#717744]/20 transition-colors"
              >
                <span>View Equipment Categories</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <IndustrialImage
              src={IMAGES.structural}
              alt="Mobile crane deployed for commercial structural rental"
              objectPosition="30% 45%"
              className="aspect-[4/3] w-full border border-[#717744]/40"
            />
          </div>
        </div>
      </section>

      {/* Rental Engagement Structures */}
      <section className="py-16 lg:py-24 border-b border-[#021202]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#717744] mb-3">Hire Arrangements</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#021202]">
              Practical rental structures for different project scales
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#021202]/15">
            {[
              {
                index: '01',
                title: 'Short-Duration & Single-Day Lifts',
                detail:
                  'Well suited to scheduled flatbed offloads, HVAC rooftop placements, generator transfers, and one-off industrial equipment picks.',
              },
              {
                index: '02',
                title: 'Multi-Day & Phased Construction Hire',
                detail:
                  'Structured scheduling for structural steel erection, precast installation sequences, and multi-trade building site hoisting.',
              },
              {
                index: '03',
                title: 'Extended Civil & Industrial Projects',
                detail:
                  'Coordinated crawler and mobile crane allocation for bridge corridors, industrial turnarounds, and heavy capital works.',
              },
            ].map((item) => (
              <div
                key={item.index}
                className="p-8 bg-white border-r border-b border-[#021202]/15 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-[#99120B] tabular-nums">{item.index}.</span>
                  <h3 className="mt-3 text-xl font-bold text-[#021202]">{item.title}</h3>
                  <p className="mt-3 text-sm text-[#021202]/75 leading-relaxed">{item.detail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/request-quote')}
                  className="mt-8 inline-flex items-center gap-2 text-xs font-mono text-[#021202] hover:text-[#99120B]"
                >
                  <span>Discuss Schedule</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Recap */}
      <section className="py-16 lg:py-24 bg-[#BCBD8B]/20">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-[#717744] mb-3">Booking Sequence</p>
          <h2 className="text-3xl font-bold text-[#021202] mb-10">
            How crane rental coordination proceeds
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="bg-[#EFF1ED] border border-[#021202]/15 p-6">
                <span className="font-mono text-xs text-[#99120B] tabular-nums">{step.number}.</span>
                <h3 className="mt-2.5 text-base font-bold text-[#021202]">{step.title}</h3>
                <p className="mt-2 text-sm text-[#021202]/75 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 4. EQUIPMENT AND CAPABILITIES PAGE
 * ==========================================================================*/
export function EquipmentPage({ onNavigate }: PageNavProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeSpot, setActiveSpot] = useState(EQUIPMENT_CATEGORIES[0].hotspots[0].id);
  const current = EQUIPMENT_CATEGORIES[selectedIdx];
  const spotObj = current.hotspots.find((h) => h.id === activeSpot) || current.hotspots[0];

  return (
    <div className="pt-16 lg:pt-[72px] bg-[#021202] text-[#EFF1ED]">
      <section className="blueprint-grid-dark border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">Equipment &amp; Capabilities</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] max-w-4xl">
            Equipment configurations matched to real working radii.
          </h1>
          <p className="mt-6 text-base text-[#EFF1ED]/75 max-w-2xl leading-relaxed">
            Inspect our six primary lifting equipment categories. Fleet capacity classes and exact boom charts are confirmed per branch availability and project load review.
          </p>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        {/* Interactive Category Switcher */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-10">
          {EQUIPMENT_CATEGORIES.map((eq, idx) => (
            <button
              key={eq.id}
              type="button"
              onClick={() => {
                setSelectedIdx(idx);
                setActiveSpot(eq.hotspots[0]?.id ?? '');
              }}
              className={`p-4 text-left border transition-colors ${
                idx === selectedIdx
                  ? 'bg-[#717744] border-[#BCBD8B] text-[#EFF1ED]'
                  : 'bg-[#021202] border-[#717744]/35 text-[#EFF1ED]/75 hover:border-[#BCBD8B]/60'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs tabular-nums">{eq.index}</span>
                <EquipmentSilhouette type={eq.silhouette} className="w-10 h-6" />
              </div>
              <span className="text-xs font-semibold block leading-snug">{eq.name}</span>
            </button>
          ))}
        </div>

        {/* Interactive Hotspot Viewer + Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          <div className="lg:col-span-7 relative border border-[#717744]/40">
            <IndustrialImage
              src={current.image}
              alt={current.imageAlt}
              objectPosition={current.imagePosition}
              scrim="subtle"
              className="aspect-[16/10] lg:h-full w-full"
            >
              {current.hotspots.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveSpot(spot.id)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={`Inspect ${spot.label}`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border transition-transform ${
                    spotObj?.id === spot.id
                      ? 'bg-[#99120B] border-[#EFF1ED] text-[#EFF1ED] scale-110 z-20'
                      : 'bg-[#021202]/85 border-[#BCBD8B] text-[#BCBD8B] z-10'
                  }`}
                >
                  <Crosshair className="w-4 h-4" />
                </button>
              ))}
              {spotObj && (
                <div className="absolute bottom-4 left-4 right-4 sm:max-w-md bg-[#021202]/92 border border-[#BCBD8B]/40 p-4">
                  <p className="font-mono text-[11px] text-[#BCBD8B]">{spotObj.label}</p>
                  <p className="mt-1 text-xs text-[#EFF1ED]/85 leading-relaxed">{spotObj.detail}</p>
                </div>
              )}
            </IndustrialImage>
          </div>
          <div className="lg:col-span-5 bg-[#021202] border border-[#717744]/40 p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[#BCBD8B]">Category {current.index}</p>
              <h2 className="mt-2 text-3xl font-bold">{current.name}</h2>
              <p className="mt-3 text-sm text-[#EFF1ED]/80 leading-relaxed">{current.summary}</p>
              <dl className="mt-6 divide-y divide-[#717744]/30 border-t border-b border-[#717744]/30">
                {current.specs.map((spec) => (
                  <div key={spec.label} className="py-3 grid grid-cols-12 gap-3 text-xs">
                    <dt className="col-span-5 font-mono text-[#BCBD8B]">{spec.label}</dt>
                    <dd className="col-span-7 text-[#EFF1ED]/85">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('/request-quote')}
                className="w-full py-3.5 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors"
              >
                Enquire About {current.name}
              </button>
            </div>
          </div>
        </div>

        {/* Full Blueprint Reference */}
        <div className="border border-[#717744]/35 p-6 sm:p-10 bg-[#021202]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#BCBD8B] mb-2">Engineering Basis</p>
              <h2 className="text-2xl sm:text-3xl font-bold">
                Equipment selection starts with radius, load, and ground pressure.
              </h2>
              <p className="mt-4 text-sm text-[#EFF1ED]/75 leading-relaxed">
                Rather than guessing tonnage, share your approximate load mass and horizontal reach from the crane setup zone. We confirm an appropriate machine configuration and rigging arrangement during project review.
              </p>
            </div>
            <div className="lg:col-span-7">
              <CraneBlueprintDiagram variant="dark" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 5. INDUSTRIES WE SERVE PAGE
 * ==========================================================================*/
export function IndustriesPage({ onNavigate }: PageNavProps) {
  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] text-[#021202]">
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">Industries We Serve</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] max-w-4xl">
            Supporting the industries that build tomorrow.
          </h1>
          <p className="mt-6 text-base text-[#EFF1ED]/75 max-w-2xl leading-relaxed">
            Each operating environment brings distinct site rules, scheduling constraints, and safety requirements. Explore how our crane hire adapts across six core industrial sectors.
          </p>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24 space-y-20">
        {INDUSTRIES.map((industry, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <article
              key={industry.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-16 border-b border-[#021202]/12 last:border-b-0 last:pb-0"
            >
              <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                <IndustrialImage
                  src={industry.image}
                  alt={industry.imageAlt}
                  objectPosition={industry.imagePosition}
                  scrim="subtle"
                  className="aspect-[16/10] lg:h-full w-full"
                />
              </div>
              <div
                className={`lg:col-span-5 bg-white border border-[#021202]/12 p-8 sm:p-10 flex flex-col justify-between ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div>
                  <span className="font-mono text-xs text-[#717744] tabular-nums">
                    Sector {industry.index}
                  </span>
                  <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#021202]">
                    {industry.name}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-[#021202]/75 leading-relaxed">
                    {industry.intro}
                  </p>
                  <div className="mt-7 pt-6 border-t border-[#021202]/10">
                    <p className="font-mono text-xs text-[#717744] mb-3">
                      Key Lifting Applications
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#021202]/80">
                      {industry.applications.map((app) => (
                        <li key={app} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-px bg-[#99120B] mt-2.5 shrink-0" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-8 pt-5 border-t border-[#021202]/10 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/services/${industry.relatedServiceSlug}`)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#021202] hover:text-[#99120B]"
                  >
                    <span>{industry.relatedServiceName}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}

/* ============================================================================
 * 6. PROJECT PORTFOLIO & PROJECT DETAIL PAGE
 * ==========================================================================*/
export function ProjectsPage({ onNavigate }: PageNavProps) {
  const [filter, setFilter] = useState<ProjectCategory>('All Projects');
  const visible =
    filter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] text-[#021202]">
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">Project Portfolio</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] max-w-4xl">
            Real projects. Practical lifting solutions.
          </h1>
          <p className="mt-6 text-base text-[#EFF1ED]/75 max-w-2xl leading-relaxed">
            Filter representative lifting environments across structural steel installation, industrial machinery movement, warehouse freight handling, and civil infrastructure support.
          </p>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="flex flex-wrap gap-2 mb-10">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-xs font-semibold border transition-colors whitespace-nowrap ${
                filter === cat
                  ? 'bg-[#021202] text-[#EFF1ED] border-[#021202]'
                  : 'bg-transparent text-[#021202]/75 border-[#021202]/20 hover:border-[#021202]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {visible.map((project, idx) => {
            const span =
              visible.length === 1
                ? 'md:col-span-12 aspect-[16/8]'
                : idx % 2 === 0
                  ? 'md:col-span-7 aspect-[16/10]'
                  : 'md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[340px]';
            return (
              <article
                key={project.slug}
                onClick={() => onNavigate(`/projects/${project.slug}`)}
                className={`group cursor-pointer ${span}`}
              >
                <IndustrialImage
                  src={project.image}
                  alt={project.imageAlt}
                  objectPosition={project.imagePosition}
                  scrim="bottom"
                  className="w-full h-full"
                  imgClassName="group-hover:scale-105"
                >
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[#EFF1ED]">
                    <p className="font-mono text-xs text-[#BCBD8B]">{project.category}</p>
                    <h2 className="mt-2 text-xl sm:text-2xl font-bold leading-snug">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#EFF1ED]/75 line-clamp-2 max-w-lg">
                      {project.summary}
                    </p>
                  </div>
                </IndustrialImage>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function ProjectDetailPage({
  project,
  onNavigate,
}: {
  project: ProjectCase;
  onNavigate: (path: string, preselectService?: string) => void;
}) {
  const relatedService = SERVICES.find((s) => s.slug === project.relatedServiceSlug);

  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] text-[#021202]">
      <section className="bg-[#021202] text-[#EFF1ED] border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <button
            type="button"
            onClick={() => onNavigate('/projects')}
            className="inline-flex items-center gap-2 text-xs font-mono text-[#BCBD8B] hover:text-[#EFF1ED] mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Project Portfolio</span>
          </button>
          <p className="font-mono text-xs text-[#BCBD8B] mb-2">
            {project.category} · {project.environment}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] max-w-4xl">
            {project.title}
          </h1>
          <div className="mt-10">
            <IndustrialImage
              src={project.image}
              alt={project.imageAlt}
              objectPosition={project.imagePosition}
              className="aspect-[16/9] w-full border border-[#717744]/40"
            />
          </div>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-10">
          <div>
            <p className="font-mono text-xs text-[#717744] mb-2">Project Overview</p>
            <p className="text-lg text-[#021202]/85 leading-relaxed">{project.summary}</p>
          </div>
          <div className="pt-8 border-t border-[#021202]/12">
            <h2 className="text-2xl font-bold text-[#021202]">Operational Challenge</h2>
            <p className="mt-3 text-base text-[#021202]/75 leading-relaxed">{project.challenge}</p>
          </div>
          <div className="pt-8 border-t border-[#021202]/12">
            <h2 className="text-2xl font-bold text-[#021202]">Coordinated Lifting Approach</h2>
            <p className="mt-3 text-base text-[#021202]/75 leading-relaxed">{project.approach}</p>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#021202]/12 p-7 space-y-5">
            <p className="font-mono text-xs text-[#717744]">Project Summary</p>
            <dl className="divide-y divide-[#021202]/10 text-sm">
              <div className="py-3">
                <dt className="text-xs font-mono text-[#021202]/55">Category</dt>
                <dd className="mt-1 font-semibold text-[#021202]">{project.category}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-mono text-[#021202]/55">Environment</dt>
                <dd className="mt-1 font-medium text-[#021202]">{project.environment}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-mono text-[#021202]/55">Equipment Configuration</dt>
                <dd className="mt-1 text-[#021202]/80">{project.equipmentUsed}</dd>
              </div>
            </dl>
            {relatedService && (
              <button
                type="button"
                onClick={() => onNavigate(`/services/${relatedService.slug}`)}
                className="w-full py-3 border border-[#021202]/25 text-xs font-semibold text-[#021202] hover:border-[#021202] transition-colors"
              >
                View {relatedService.pageTitle}
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                onNavigate('/request-quote', relatedService?.pageTitle ?? '')
              }
              className="w-full py-3.5 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors"
            >
              Enquire About a Similar Lift
            </button>
          </div>
        </aside>
      </section>
    </div>
  );
}

/* ============================================================================
 * 7. SAFETY AND OPERATIONAL PRACTICES PAGE
 * ==========================================================================*/
export function SafetyPage({ onNavigate }: PageNavProps) {
  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] text-[#021202]">
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#BCBD8B] mb-4">
              Safety &amp; Operational Responsibility
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06]">
              Every lift deserves careful consideration.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#EFF1ED]/80 leading-relaxed max-w-2xl">
              Responsible crane operation depends on verifying load data, respecting ground and weather realities, and maintaining disciplined alignment with site project teams.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="border border-[#717744]/40 bg-[#021202]/80 p-5">
              <CraneBlueprintDiagram variant="dark" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#021202]/15">
          {SAFETY_PRINCIPLES.map((item) => (
            <div key={item.index} className="p-8 bg-white border-r border-b border-[#021202]/15">
              <span className="font-mono text-xs text-[#99120B] tabular-nums">{item.index}.</span>
              <h2 className="mt-3 text-xl font-bold text-[#021202]">{item.title}</h2>
              <p className="mt-3 text-sm text-[#021202]/75 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-[#BCBD8B]/25 border border-[#717744]/35 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-[#021202]">
              Have site-specific safety inductions or lift-plan documentation requirements?
            </h2>
            <p className="mt-2 text-sm text-[#021202]/75 leading-relaxed">
              Share your contractor safety briefing details when submitting a project enquiry so our team can align operational paperwork before mobilization.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/request-quote')}
            className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Share Project Requirements</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 8. FAQS PAGE
 * ==========================================================================*/
export function FaqsPage({ onNavigate }: PageNavProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] text-[#021202]">
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">Frequently Asked Questions</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] max-w-3xl">
            Need help planning your next lift?
          </h1>
          <p className="mt-5 text-base text-[#EFF1ED]/75 max-w-2xl leading-relaxed">
            Clear answers on crane rental services, quoting inputs, site coordination, and specialized industrial lifting enquiries.
          </p>
        </div>
      </section>

      <section className="max-w-[1040px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="divide-y divide-[#021202]/15 border-t border-b border-[#021202]/15">
          {HOME_FAQS.map((faq, idx) => {
            const open = openIdx === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : idx)}
                  aria-expanded={open}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left group"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#717744] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="text-lg font-semibold text-[#021202] group-hover:text-[#99120B] transition-colors">
                      {faq.question}
                    </span>
                  </span>
                  <span className="w-9 h-9 flex items-center justify-center border border-[#021202]/20 shrink-0">
                    {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                {open && (
                  <p className="pb-6 pl-10 pr-4 text-base text-[#021202]/75 leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 p-8 bg-[#021202] text-[#EFF1ED] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold">Still have a project-specific question?</h2>
            <p className="mt-1.5 text-sm text-[#EFF1ED]/75">
              Reach out to our lifting coordinators to walk through your site conditions directly.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/request-quote')}
            className="px-6 py-3.5 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors whitespace-nowrap shrink-0"
          >
            Request a Quote
          </button>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 9. BLOG / INDUSTRY INSIGHTS & ARTICLE DETAIL PAGE
 * ==========================================================================*/
export function InsightsPage({ onNavigate }: PageNavProps) {
  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] text-[#021202]">
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">Industry Insights</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] max-w-4xl">
            Practical guides for site engineers and project managers.
          </h1>
          <p className="mt-5 text-base text-[#EFF1ED]/75 max-w-2xl leading-relaxed">
            Field notes on working radius planning, crane mobilization preparation, and coordinating heavy machinery transfers safely.
          </p>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {INSIGHTS.map((article) => (
            <article
              key={article.slug}
              onClick={() => onNavigate(`/insights/${article.slug}`)}
              className="group cursor-pointer bg-white border border-[#021202]/12 hover:border-[#021202] transition-colors flex flex-col justify-between"
            >
              <IndustrialImage
                src={article.image}
                alt={article.imageAlt}
                objectPosition={article.imagePosition}
                scrim="subtle"
                className="aspect-[16/10] w-full"
                imgClassName="group-hover:scale-105"
              />
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#717744]">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-bold text-[#021202] group-hover:text-[#99120B] transition-colors leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#021202]/75 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#021202]/10 inline-flex items-center gap-2 text-xs font-mono text-[#021202]">
                  <span>Read Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function InsightDetailPage({
  article,
  onNavigate,
}: {
  article: InsightArticle;
  onNavigate: (path: string) => void;
}) {
  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] text-[#021202]">
      <article>
        <header className="bg-[#021202] text-[#EFF1ED] border-b border-[#717744]/30">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
            <button
              type="button"
              onClick={() => onNavigate('/insights')}
              className="inline-flex items-center gap-2 text-xs font-mono text-[#BCBD8B] hover:text-[#EFF1ED] mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Industry Insights</span>
            </button>
            <div className="flex items-center gap-2 text-xs font-mono text-[#BCBD8B]">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
            <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
              {article.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#EFF1ED]/80 leading-relaxed">
              {article.excerpt}
            </p>
          </div>
        </header>

        <div className="max-w-[1000px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
          <IndustrialImage
            src={article.image}
            alt={article.imageAlt}
            objectPosition={article.imagePosition}
            className="aspect-[16/9] w-full mb-12"
          />

          <div className="space-y-10 max-w-3xl">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="text-2xl font-bold text-[#021202]">{sec.heading}</h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-base text-[#021202]/80 leading-relaxed">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-[#021202]/15 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#021202]/75">
              Planning an upcoming heavy lift? Share your drawings or site details with our team.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/request-quote')}
              className="px-6 py-3 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors"
            >
              Request a Project Quote
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

/* ============================================================================
 * 10. CONTACT US PAGE
 * ==========================================================================*/
export function ContactPage({ onNavigate }: PageNavProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please enter your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] text-[#021202]">
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <p className="font-mono text-xs text-[#BCBD8B] mb-4">Contact Us</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] max-w-3xl">
            Connect directly with our lifting coordination desk.
          </h1>
          <p className="mt-5 text-base text-[#EFF1ED]/75 max-w-2xl leading-relaxed">
            For general enquiries, crane availability discussions, or scheduling support, call our team directly or send a message below.
          </p>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Direct Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#021202]/12 p-8 space-y-6">
            <h2 className="text-xl font-bold text-[#021202]">Operations &amp; Dispatch</h2>
            <div className="space-y-4 text-sm">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-start gap-3.5 text-[#021202] hover:text-[#99120B]"
              >
                <Phone className="w-4 h-4 mt-1 text-[#717744] shrink-0" />
                <div>
                  <p className="font-mono text-xs text-[#717744]">Phone</p>
                  <p className="font-semibold text-base tabular-nums">{COMPANY_INFO.phoneDisplay}</p>
                </div>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-start gap-3.5 text-[#021202] hover:text-[#99120B]"
              >
                <Mail className="w-4 h-4 mt-1 text-[#717744] shrink-0" />
                <div>
                  <p className="font-mono text-xs text-[#717744]">Email</p>
                  <p className="font-semibold">{COMPANY_INFO.email}</p>
                </div>
              </a>
              <div className="flex items-start gap-3.5 text-[#021202]/80">
                <MapPin className="w-4 h-4 mt-1 text-[#717744] shrink-0" />
                <div>
                  <p className="font-mono text-xs text-[#717744]">Operations Yard</p>
                  <p>{COMPANY_INFO.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 text-[#021202]/80">
                <Clock className="w-4 h-4 mt-1 text-[#717744] shrink-0" />
                <div>
                  <p className="font-mono text-xs text-[#717744]">Dispatch Hours</p>
                  <p>{COMPANY_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#021202] text-[#EFF1ED] p-8 space-y-4">
            <p className="font-mono text-xs text-[#BCBD8B]">Need a Detailed Crane Quote?</p>
            <p className="text-sm text-[#EFF1ED]/80 leading-relaxed">
              Use our structured Project Quote form to submit load weights, expected rental dates, and site photos or drawings.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/request-quote')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors"
            >
              <span>Open Request a Quote Form</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          {sent ? (
            <div className="bg-white border border-[#021202]/15 p-10 flex items-start gap-4">
              <CheckCircle2 className="w-7 h-7 text-[#717744] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-2xl font-bold text-[#021202]">Message received</h2>
                <p className="mt-2 text-sm text-[#021202]/75 leading-relaxed">
                  Thank you, {name}. Our coordination desk will review your enquiry and follow up at {email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-6 px-5 py-2.5 bg-[#021202] text-[#EFF1ED] text-xs font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#021202]/12 p-8 sm:p-10 space-y-6"
            >
              <h2 className="text-xl font-bold text-[#021202]">Send a Direct Message</h2>
              {error && (
                <div className="p-4 bg-[#99120B]/10 border border-[#99120B] text-xs text-[#99120B] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="c-name" className="block text-sm font-semibold mb-2">
                    Full Name <span className="text-[#99120B]">*</span>
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border border-[#021202]/20 focus:bg-white focus:border-[#021202]"
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="block text-sm font-semibold mb-2">
                    Phone Number
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border border-[#021202]/20 focus:bg-white focus:border-[#021202]"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="c-email" className="block text-sm font-semibold mb-2">
                  Email Address <span className="text-[#99120B]">*</span>
                </label>
                <input
                  id="c-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border border-[#021202]/20 focus:bg-white focus:border-[#021202]"
                />
              </div>
              <div>
                <label htmlFor="c-msg" className="block text-sm font-semibold mb-2">
                  How can we assist? <span className="text-[#99120B]">*</span>
                </label>
                <textarea
                  id="c-msg"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border border-[#021202]/20 focus:bg-white focus:border-[#021202]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors"
              >
                <span>Send Message</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 11. LEGAL PAGES (PRIVACY POLICY & TERMS)
 * ==========================================================================*/
export function LegalPage({
  type,
  onNavigate,
}: {
  type: 'privacy' | 'terms';
  onNavigate: (path: string) => void;
}) {
  const isPrivacy = type === 'privacy';
  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] text-[#021202]">
      <section className="bg-[#021202] text-[#EFF1ED] border-b border-[#717744]/30">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <p className="font-mono text-xs text-[#BCBD8B] mb-3">Legal Documentation</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>
        </div>
      </section>

      <section className="max-w-[1000px] mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-8 text-sm sm:text-base text-[#021202]/80 leading-relaxed">
        {isPrivacy ? (
          <>
            <p>
              {COMPANY_INFO.name} respects the privacy of project managers, contractors, and business visitors submitting crane rental enquiries through this website.
            </p>
            <div>
              <h2 className="text-xl font-bold text-[#021202] mb-2">Information Collected</h2>
              <p>
                When you submit a project quote or contact form, we collect contact information (name, company, phone number, email) alongside project parameters and any optional site photos or drawings you provide.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#021202] mb-2">How Information Is Used</h2>
              <p>
                Submitted information is used strictly to assess lifting requirements, prepare crane rental proposals, coordinate scheduling, and communicate with your project team. We do not sell client contact data to third parties.
              </p>
            </div>
          </>
        ) : (
          <>
            <p>
              Information published on this website provides a general overview of crane rental and heavy lifting services offered by {COMPANY_INFO.name}.
            </p>
            <div>
              <h2 className="text-xl font-bold text-[#021202] mb-2">Project Quotes &amp; Equipment Suitability</h2>
              <p>
                All crane selections, scheduling availability, and commercial proposals are subject to formal project review, verified load weights, ground condition assessment, and executed hire agreements.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#021202] mb-2">Site Responsibility</h2>
              <p>
                Clients and site contractors are responsible for disclosing accurate load weights, underground utility locations, and site access rules prior to mobilization.
              </p>
            </div>
          </>
        )}
        <div className="pt-6 border-t border-[#021202]/15">
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="text-sm font-semibold text-[#99120B] hover:underline"
          >
            Contact our office with any legal or documentation questions
          </button>
        </div>
      </section>
    </div>
  );
}
