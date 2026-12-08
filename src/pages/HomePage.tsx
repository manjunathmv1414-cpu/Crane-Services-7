import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Crosshair,
} from 'lucide-react';
import {
  IMAGES,
  SERVICES,
  EQUIPMENT_CATEGORIES,
  INDUSTRIES,
  PROCESS_STEPS,
  PROJECT_CATEGORIES,
  PROJECTS,
  WHY_CHOOSE_PILLARS,
  SAFETY_PRINCIPLES,
  TESTIMONIALS,
  HOME_FAQS,
  type ProjectCategory,
} from '../data/siteData';
import {
  ServiceLineIcon,
  CraneRotationDial,
  LiftingCableGraphic,
  CraneBlueprintDiagram,
  EquipmentSilhouette,
  IsometricSiteGraphic,
  IndustrialImage,
} from '../components/Graphics';

interface HomePageProps {
  onNavigate: (path: string, preselectService?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeEquipmentIdx, setActiveEquipmentIdx] = useState(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string>(
    EQUIPMENT_CATEGORIES[0].hotspots[0].id
  );
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);
  const [selectedProjectCat, setSelectedProjectCat] =
    useState<ProjectCategory>('All Projects');
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeService = SERVICES[activeServiceIdx];
  const activeEquipment = EQUIPMENT_CATEGORIES[activeEquipmentIdx];
  const activeHotspot =
    activeEquipment.hotspots.find((h) => h.id === activeHotspotId) ||
    activeEquipment.hotspots[0];

  const filteredProjects =
    selectedProjectCat === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedProjectCat);

  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  const handleSelectEquipment = (idx: number) => {
    setActiveEquipmentIdx(idx);
    setActiveHotspotId(EQUIPMENT_CATEGORIES[idx].hotspots[0]?.id ?? '');
  };

  return (
    <div className="bg-[#EFF1ED] text-[#021202]">
      {/* =================================================================== */}
      {/* SECTION 1 – IMPACTFUL HERO: THE POWER BEHIND EVERY LIFT             */}
      {/* =================================================================== */}
      <section className="relative pt-16 lg:pt-[72px] bg-[#021202] text-[#EFF1ED] overflow-hidden">
        {/* Technical Grid Background */}
        <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-70" />

        {/* Rotating Slewing-Ring Graphic */}
        <div className="pointer-events-none absolute -left-24 top-20 w-[440px] h-[440px] opacity-65 hidden xl:block">
          <CraneRotationDial className="w-full h-full animate-crane-dial" />
        </div>

        {/* Vertical Hoist Cable Accent */}
        <div className="pointer-events-none absolute top-16 right-[46%] hidden lg:block z-20 opacity-80">
          <LiftingCableGraphic className="w-12 h-52 animate-cable-sway" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[calc(100vh-4.5rem)] lg:min-h-[760px]">
          {/* Left Editorial Split */}
          <div className="lg:col-span-6 xl:col-span-6 px-5 sm:px-8 lg:pr-12 py-14 sm:py-20 lg:py-24 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[#BCBD8B] tracking-wide mb-6">
                Crane Rental &amp; Heavy Lifting Operations
              </p>

              <h1 className="font-display text-[clamp(2.5rem,4.6vw,4.35rem)] font-bold tracking-tight leading-[1.03] text-[#EFF1ED]">
                HEAVY LIFTING.{' '}
                <span className="block mt-1">
                  <span className="text-[#BCBD8B]">PRECISE</span>{' '}
                  EXECUTION<span className="text-[#99120B]">.</span>
                </span>
              </h1>

              <p className="mt-7 text-base sm:text-lg text-[#EFF1ED]/80 leading-relaxed max-w-xl">
                Professional crane rental and heavy lifting solutions for construction, industrial, infrastructure and equipment handling projects.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/request-quote')}
                  className="inline-flex items-center gap-3 px-7 py-4 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors whitespace-nowrap"
                >
                  <span>Get a Project Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#capabilities"
                  className="inline-flex items-center gap-2.5 px-7 py-4 border border-[#717744] text-[#EFF1ED] text-sm font-semibold hover:bg-[#717744]/20 transition-colors whitespace-nowrap"
                >
                  <span>Discover Our Capabilities</span>
                  <ArrowUpRight className="w-4 h-4 text-[#BCBD8B]" />
                </a>
              </div>
            </div>

            {/* Grounded Operational Disciplines Strip (No vanity stats) */}
            <div className="mt-14 pt-8 border-t border-[#717744]/35 grid grid-cols-3 gap-6">
              <div>
                <p className="font-mono text-xs text-[#BCBD8B] tabular-nums">01</p>
                <p className="mt-1 text-sm font-medium text-[#EFF1ED]">
                  Mobile &amp; Crawler Fleet
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#BCBD8B] tabular-nums">02</p>
                <p className="mt-1 text-sm font-medium text-[#EFF1ED]">
                  Construction &amp; Civil
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#BCBD8B] tabular-nums">03</p>
                <p className="mt-1 text-sm font-medium text-[#EFF1ED]">
                  Industrial Rigging
                </p>
              </div>
            </div>
          </div>

          {/* Right Diagonal Boom Photographic Split */}
          <div className="lg:col-span-6 xl:col-span-6 relative min-h-[420px] lg:min-h-full">
            <IndustrialImage
              src={IMAGES.structural}
              alt="Hydraulic mobile crane boom extending diagonally while lifting a structural steel beam"
              objectPosition="38% 35%"
              scrim="left"
              className="w-full h-full"
            >
              {/* Diagonal Architectural Framing Lines */}
              <svg
                viewBox="0 0 600 720"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                <line
                  x1="0"
                  y1="620"
                  x2="520"
                  y2="0"
                  stroke="#BCBD8B"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />
                <line
                  x1="48"
                  y1="0"
                  x2="48"
                  y2="720"
                  stroke="#BCBD8B"
                  strokeOpacity="0.18"
                  strokeWidth="1"
                />
                <circle
                  cx="420"
                  cy="160"
                  r="96"
                  stroke="#BCBD8B"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
              </svg>

              {/* Editorial Field Caption */}
              <div className="absolute bottom-6 left-6 right-6 sm:left-8 sm:right-8 bg-[#021202]/85 backdrop-blur-sm border border-[#BCBD8B]/25 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[#BCBD8B]">
                    Structured Lift Coordination
                  </p>
                  <p className="mt-1 text-sm text-[#EFF1ED]/90">
                    Load review, radius assessment, and site-ready crane mobilization.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/equipment')}
                  className="text-xs font-mono text-[#BCBD8B] hover:text-[#EFF1ED] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>Explore Equipment</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </IndustrialImage>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 2 – PROJECT CHALLENGES WE HELP SOLVE                        */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#EFF1ED] border-b border-[#021202]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          {/* Section Header + Isometric Site Graphic */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#717744] mb-3">
                01. Project Requirements
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-[#021202]">
                WHEN THE LOAD IS HEAVY, THE RIGHT SUPPORT MATTERS.
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4">
              <p className="text-base text-[#021202]/75 leading-relaxed max-w-md lg:text-right">
                Every lift presents its own site access geometry, ground conditions, and schedule constraints. Identify the project challenge you are planning for below.
              </p>
            </div>
          </div>

          {/* Editorial Asymmetric Problem-Solution Panels (Zero Identical Cards) */}
          <div className="space-y-12 lg:space-y-16">
            {/* Row 1: Large Feature Panel + Overlapping Architectural Block */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <IndustrialImage
                  src={IMAGES.structural}
                  alt="Moving oversized construction materials and structural components on a build site"
                  objectPosition="center 35%"
                  scrim="subtle"
                  className="aspect-[16/10] w-full"
                />
              </div>
              <div className="lg:col-span-5 lg:-ml-16 relative z-10 bg-[#021202] text-[#EFF1ED] p-8 sm:p-10 border border-[#717744]/40">
                <p className="font-mono text-xs text-[#BCBD8B] mb-4">
                  Construction &amp; Structural Challenges
                </p>
                <div className="space-y-6">
                  <div className="pb-6 border-b border-[#717744]/30">
                    <h3 className="text-xl font-semibold text-[#EFF1ED]">
                      Moving oversized construction materials
                    </h3>
                    <p className="mt-2 text-sm text-[#EFF1ED]/75 leading-relaxed">
                      Hoisting precast panels, steel bundles, timber trusses, and facade frames cleanly from street-side trailers to elevated build decks.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('/services/heavy-construction-material-lifting')}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-[#BCBD8B] hover:text-[#EFF1ED]"
                    >
                      <span>Construction Material Lifting</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-[#EFF1ED]">
                      Installing structural components
                    </h3>
                    <p className="mt-2 text-sm text-[#EFF1ED]/75 leading-relaxed">
                      Holding steel columns, long-span girders, and concrete beams steady while erection crews complete bolted connections.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('/services/structural-component-installation')}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-[#BCBD8B] hover:text-[#EFF1ED]"
                    >
                      <span>Structural Component Installation</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: Three Varied-Proportion Panels with Custom Isometric Graphic */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-4 bg-[#BCBD8B]/25 border border-[#717744]/30 p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs text-[#717744] mb-3">
                    Industrial &amp; Plant Environments
                  </p>
                  <h3 className="text-2xl font-bold text-[#021202]">
                    Positioning industrial machinery
                  </h3>
                  <p className="mt-3 text-sm text-[#021202]/75 leading-relaxed">
                    Coordinating spreader-bar rigging and careful hoist modulation to transfer presses, turbines, and production machinery onto anchor plinths.
                  </p>
                </div>
                <div className="my-6">
                  <IsometricSiteGraphic className="w-full h-auto" />
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/services/industrial-machinery-moving')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#021202] hover:text-[#99120B] transition-colors"
                >
                  <span>Explore Machinery Moving</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between gap-6">
                <IndustrialImage
                  src={IMAGES.warehouse}
                  alt="Handling heavy equipment in an industrial logistics yard"
                  objectPosition="60% 45%"
                  scrim="bottom"
                  className="aspect-[4/3] w-full"
                >
                  <div className="absolute bottom-5 left-5 right-5 text-[#EFF1ED]">
                    <p className="font-mono text-xs text-[#BCBD8B]">Logistics &amp; Yard Transfers</p>
                    <h3 className="mt-1 text-xl font-bold">Handling heavy equipment</h3>
                  </div>
                </IndustrialImage>
                <div className="px-1">
                  <p className="text-sm text-[#021202]/75 leading-relaxed">
                    Offloading heavy generators, transformers, and skidded plant equipment from flatbed transport directly to staging yards or foundations.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services/loading-and-unloading-equipment')}
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#021202] hover:text-[#99120B] transition-colors"
                  >
                    <span>Equipment Loading &amp; Unloading</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between gap-6">
                <div className="px-1 order-2 lg:order-1">
                  <p className="font-mono text-xs text-[#717744] mb-2">Civil &amp; Public Works</p>
                  <h3 className="text-xl font-bold text-[#021202]">
                    Supporting complex infrastructure work
                  </h3>
                  <p className="mt-2.5 text-sm text-[#021202]/75 leading-relaxed">
                    Supplying tracked crawler and mobile crane solutions for precast bridge girders, utility chambers, and scheduled roadway possession lifts.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services/infrastructure-project-lifting-support')}
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#021202] hover:text-[#99120B] transition-colors"
                  >
                    <span>Infrastructure Lifting Support</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <IndustrialImage
                  src={IMAGES.crawler}
                  alt="Crawler crane supporting civil bridge infrastructure project"
                  objectPosition="50% 45%"
                  scrim="subtle"
                  className="aspect-[4/3] w-full order-1 lg:order-2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 3 – OUR CORE LIFTING CAPABILITIES (INTERACTIVE DISCOVERY)   */}
      {/* =================================================================== */}
      <section
        id="capabilities"
        className="py-20 lg:py-28 bg-[#EFF1ED] blueprint-grid-light border-b border-[#021202]/10"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#717744] mb-3">
                02. Core Lifting Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-[#021202]">
                ONE PARTNER. MULTIPLE LIFTING SOLUTIONS.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#021202] border-b border-[#021202] pb-1 hover:text-[#99120B] hover:border-[#99120B] transition-colors self-start lg:self-end whitespace-nowrap"
            >
              <span>View Complete Services Index</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Split: Large Featured Preview Left + Asymmetric 8-Service Discovery Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Sticky Large Featured Service Visual */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="bg-[#021202] text-[#EFF1ED] border border-[#021202]">
                <IndustrialImage
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  objectPosition={activeService.imagePosition}
                  scrim="bottom"
                  className="aspect-[4/3] w-full"
                >
                  <div className="absolute top-5 left-5 bg-[#021202]/85 px-3 py-1.5 border border-[#BCBD8B]/30">
                    <span className="font-mono text-xs text-[#BCBD8B] tabular-nums">
                      Capability {activeService.index} / 08
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-6 right-6">
                    <p className="text-2xl font-display font-bold text-[#EFF1ED]">
                      {activeService.shortTitle}
                    </p>
                  </div>
                </IndustrialImage>

                <div className="p-6 sm:p-8 space-y-5">
                  <p className="text-sm text-[#EFF1ED]/80 leading-relaxed">
                    {activeService.introLead}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/services/${activeService.slug}`)}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#99120B] text-[#EFF1ED] text-xs font-semibold hover:bg-[#7f0e08] transition-colors whitespace-nowrap"
                    >
                      <span>Explore Service Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/request-quote', activeService.pageTitle)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#BCBD8B] hover:text-[#EFF1ED] transition-colors whitespace-nowrap"
                    >
                      <span>Enquire for this service</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Asymmetric Interactive List of All 8 Services */}
            <div className="lg:col-span-7 divide-y divide-[#021202]/15 border-t border-b border-[#021202]/15 bg-[#EFF1ED]/85">
              {SERVICES.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <div
                    key={service.slug}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onFocus={() => setActiveServiceIdx(idx)}
                    className={`group transition-colors duration-150 ${
                      isActive ? 'bg-[#021202] text-[#EFF1ED]' : 'hover:bg-[#BCBD8B]/20 text-[#021202]'
                    }`}
                  >
                    <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveServiceIdx(idx)}
                        className="flex items-start gap-4 sm:gap-5 text-left flex-1"
                      >
                        <span
                          className={`font-mono text-xs mt-1 tabular-nums shrink-0 ${
                            isActive ? 'text-[#BCBD8B]' : 'text-[#717744]'
                          }`}
                        >
                          {service.index}.
                        </span>
                        <span
                          className={`mt-0.5 shrink-0 ${
                            isActive ? 'text-[#BCBD8B]' : 'text-[#717744]'
                          }`}
                        >
                          <ServiceLineIcon type={service.icon} className="w-7 h-7" />
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold leading-snug">
                            {service.shortTitle}
                          </h3>
                          <p
                            className={`mt-1.5 text-sm leading-relaxed max-w-xl ${
                              isActive ? 'text-[#EFF1ED]/75' : 'text-[#021202]/70'
                            }`}
                          >
                            {service.summary}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onNavigate(`/services/${service.slug}`)}
                        aria-label={`View ${service.pageTitle} page`}
                        className={`inline-flex items-center gap-1.5 text-xs font-mono px-3.5 py-2 border transition-colors self-start sm:self-center whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'border-[#BCBD8B]/40 text-[#BCBD8B] hover:bg-[#99120B] hover:border-[#99120B] hover:text-[#EFF1ED]'
                            : 'border-[#021202]/20 text-[#021202] hover:border-[#021202]'
                        }`}
                      >
                        <span>View Page</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 4 – EQUIPMENT AND CRANE CAPABILITIES (INTERACTIVE HOTSPOTS) */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#BCBD8B] mb-3">
                03. Fleet &amp; Equipment Architecture
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-[#EFF1ED]">
                CAPABLE EQUIPMENT FOR DEMANDING PROJECTS.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm text-[#EFF1ED]/70 max-w-md lg:ml-auto leading-relaxed">
                Select an equipment category below and inspect the interactive technical points. Confirmed model capacities are matched to your project load chart during review.
              </p>
            </div>
          </div>

          {/* Interactive Equipment Category Bar with Silhouettes */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-10">
            {EQUIPMENT_CATEGORIES.map((eq, idx) => {
              const selected = idx === activeEquipmentIdx;
              return (
                <button
                  key={eq.id}
                  type="button"
                  onClick={() => handleSelectEquipment(idx)}
                  className={`p-4 text-left border transition-colors flex flex-col justify-between gap-3 ${
                    selected
                      ? 'bg-[#717744] border-[#BCBD8B] text-[#EFF1ED]'
                      : 'bg-[#021202]/90 border-[#717744]/35 text-[#EFF1ED]/75 hover:border-[#BCBD8B]/60 hover:text-[#EFF1ED]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] opacity-80 tabular-nums">
                      {eq.index}
                    </span>
                    <EquipmentSilhouette type={eq.silhouette} className="w-11 h-7" />
                  </div>
                  <span className="text-xs font-semibold leading-snug">
                    {eq.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Equipment Showcase: Interactive Image Hotspots + Spec Ledger */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Interactive Photographic Panel with Hotspots */}
            <div className="lg:col-span-7 relative border border-[#717744]/40">
              <IndustrialImage
                src={activeEquipment.image}
                alt={activeEquipment.imageAlt}
                objectPosition={activeEquipment.imagePosition}
                scrim="subtle"
                className="aspect-[16/11] lg:h-full w-full"
              >
                {/* Engineering Measurement Frame Overlay */}
                <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#EFF1ED]/90">
                  <span className="bg-[#021202]/80 px-2.5 py-1 border border-[#BCBD8B]/30">
                    {activeEquipment.name}
                  </span>
                  <span className="bg-[#021202]/80 px-2.5 py-1 border border-[#BCBD8B]/30 hidden sm:inline">
                    Select Technical Markers
                  </span>
                </div>

                {/* Interactive Hotspots */}
                {activeEquipment.hotspots.map((spot) => {
                  const isSpotActive = activeHotspot?.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      aria-label={`Inspect ${spot.label}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border transition-transform duration-150 ${
                        isSpotActive
                          ? 'bg-[#99120B] border-[#EFF1ED] text-[#EFF1ED] scale-110 z-20'
                          : 'bg-[#021202]/85 border-[#BCBD8B] text-[#BCBD8B] hover:scale-105 z-10'
                      }`}
                    >
                      <Crosshair className="w-4 h-4" />
                    </button>
                  );
                })}

                {/* Active Hotspot Technical Readout */}
                {activeHotspot && (
                  <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md bg-[#021202]/92 backdrop-blur-sm border border-[#BCBD8B]/40 p-4">
                    <p className="font-mono text-[11px] text-[#BCBD8B]">
                      Technical Inspection Point
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#EFF1ED]">
                      {activeHotspot.label}
                    </p>
                    <p className="mt-1 text-xs text-[#EFF1ED]/80 leading-relaxed">
                      {activeHotspot.detail}
                    </p>
                  </div>
                )}
              </IndustrialImage>
            </div>

            {/* Right Technical Specification Ledger */}
            <div className="lg:col-span-5 bg-[#021202] border border-[#717744]/40 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-[#BCBD8B]">
                  Category {activeEquipment.index} · Operational Profile
                </p>
                <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-[#EFF1ED]">
                  {activeEquipment.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#BCBD8B]">
                  {activeEquipment.tagline}
                </p>
                <p className="mt-4 text-sm text-[#EFF1ED]/75 leading-relaxed">
                  {activeEquipment.summary}
                </p>

                {/* Technical Specification Rows */}
                <dl className="mt-7 divide-y divide-[#717744]/30 border-t border-b border-[#717744]/30">
                  {activeEquipment.specs.map((spec) => (
                    <div key={spec.label} className="py-3 grid grid-cols-12 gap-3 text-xs">
                      <dt className="col-span-5 font-mono text-[#BCBD8B]">
                        {spec.label}
                      </dt>
                      <dd className="col-span-7 text-[#EFF1ED]/85">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6">
                  <p className="font-mono text-[11px] text-[#BCBD8B] mb-2.5">
                    Primary Applications
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#EFF1ED]/80">
                    {activeEquipment.idealFor.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-px bg-[#99120B] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#717744]/30 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/request-quote')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#99120B] text-[#EFF1ED] text-xs font-semibold hover:bg-[#7f0e08] transition-colors whitespace-nowrap"
                >
                  <span>Check Fleet Availability</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/equipment')}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#BCBD8B] hover:text-[#EFF1ED]"
                >
                  <span>Full Equipment Guide</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 5 – INDUSTRIES AND PROJECT ENVIRONMENTS (HORIZONTAL STORY)  */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#EFF1ED] border-b border-[#021202]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#717744] mb-3">
                04. Project Environments
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-[#021202]">
                SUPPORTING THE INDUSTRIES THAT BUILD TOMORROW.
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start lg:self-end">
              <button
                type="button"
                onClick={() =>
                  setActiveIndustryIdx(
                    (prev) => (prev - 1 + INDUSTRIES.length) % INDUSTRIES.length
                  )
                }
                aria-label="Previous industry"
                className="w-11 h-11 flex items-center justify-center border border-[#021202]/25 text-[#021202] hover:bg-[#021202] hover:text-[#EFF1ED] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="font-mono text-xs text-[#021202]/70 tabular-nums px-2">
                {String(activeIndustryIdx + 1).padStart(2, '0')} / {String(INDUSTRIES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveIndustryIdx((prev) => (prev + 1) % INDUSTRIES.length)
                }
                aria-label="Next industry"
                className="w-11 h-11 flex items-center justify-center border border-[#021202]/25 text-[#021202] hover:bg-[#021202] hover:text-[#EFF1ED] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Horizontal Industry Selector Rail */}
          <div className="flex overflow-x-auto gap-2 pb-4 mb-8 border-b border-[#021202]/15">
            {INDUSTRIES.map((ind, idx) => {
              const isCurrent = idx === activeIndustryIdx;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setActiveIndustryIdx(idx)}
                  className={`px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                    isCurrent
                      ? 'bg-[#021202] text-[#EFF1ED] border-[#021202]'
                      : 'bg-transparent text-[#021202]/75 border-[#021202]/15 hover:border-[#021202]'
                  }`}
                >
                  <span className="font-mono mr-2 opacity-70 tabular-nums">{ind.index}.</span>
                  {ind.name}
                </button>
              );
            })}
          </div>

          {/* Alternating Horizontal Storytelling Feature */}
          {(() => {
            const industry = INDUSTRIES[activeIndustryIdx];
            const imageFirst = activeIndustryIdx % 2 === 0;
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div
                  className={`lg:col-span-7 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <IndustrialImage
                    src={industry.image}
                    alt={industry.imageAlt}
                    objectPosition={industry.imagePosition}
                    scrim="subtle"
                    className="aspect-[16/10] lg:h-full w-full"
                  />
                </div>

                <div
                  className={`lg:col-span-5 flex flex-col justify-between bg-[#BCBD8B]/20 border border-[#717744]/25 p-8 sm:p-10 ${
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div>
                    <p className="font-mono text-xs text-[#717744] tabular-nums">
                      Sector {industry.index} of 06
                    </p>
                    <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-[#021202] leading-tight">
                      {industry.name}
                    </h3>
                    <p className="mt-4 text-base text-[#021202]/80 leading-relaxed">
                      {industry.intro}
                    </p>

                    <div className="mt-8 pt-6 border-t border-[#021202]/12">
                      <p className="font-mono text-xs text-[#717744] mb-3.5">
                        Relevant Lifting Applications
                      </p>
                      <ul className="space-y-3">
                        {industry.applications.map((app, i) => (
                          <li key={app} className="flex items-start gap-3 text-sm text-[#021202]/85">
                            <span className="font-mono text-xs text-[#99120B] mt-0.5 tabular-nums">
                              0{i + 1}
                            </span>
                            <span>{app}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#021202]/12 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/services/${industry.relatedServiceSlug}`)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#021202] hover:text-[#99120B] transition-colors"
                    >
                      <span>{industry.relatedServiceName}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/industries')}
                      className="text-xs font-mono text-[#717744] hover:text-[#021202]"
                    >
                      All Industries
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 6 – HOW WE APPROACH A LIFTING PROJECT (BLUEPRINT WORKFLOW)  */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-[#BCBD8B] mb-3">
                05. Operational Workflow
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-[#EFF1ED]">
                A STRUCTURED APPROACH TO EVERY PROJECT.
              </h2>
              <p className="mt-5 text-base text-[#EFF1ED]/75 leading-relaxed max-w-xl">
                Reliable heavy lifting begins well before the crane arrives at your gate. Each stage follows a clear operational sequence with direct communication across your project team.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="border border-[#717744]/40 bg-[#021202]/80 p-4 sm:p-6">
                <CraneBlueprintDiagram variant="dark" className="w-full h-auto" />
              </div>
            </div>
          </div>

          {/* Connected 5-Step Engineering Blueprint Workflow */}
          <div className="relative">
            {/* Horizontal connecting datum line on desktop */}
            <div
              className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-[#717744]/55"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="relative bg-[#021202] border border-[#717744]/40 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="inline-flex items-center justify-center w-11 h-11 bg-[#717744]/25 border border-[#BCBD8B]/50 font-mono text-sm font-semibold text-[#BCBD8B] tabular-nums">
                        {step.number}
                      </span>
                      <span className="font-mono text-[11px] text-[#717744]">
                        Step {step.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#EFF1ED] leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#EFF1ED]/75 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <p className="mt-6 pt-4 border-t border-[#717744]/25 font-mono text-[11px] text-[#BCBD8B]/80">
                    {step.technicalNote}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 7 – PROJECT GALLERY: SEE OUR WORK IN ACTION                 */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#EFF1ED] border-b border-[#021202]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#717744] mb-3">
                06. Project Portfolio
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-[#021202]">
                REAL PROJECTS. PRACTICAL LIFTING SOLUTIONS.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#021202] border-b border-[#021202] pb-1 hover:text-[#99120B] hover:border-[#99120B] transition-colors self-start lg:self-end whitespace-nowrap"
            >
              <span>Browse Full Portfolio</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Category Filter Bar */}
          <div className="flex flex-wrap gap-2 mb-10">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = selectedProjectCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedProjectCat(cat)}
                  className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap border ${
                    active
                      ? 'bg-[#021202] text-[#EFF1ED] border-[#021202]'
                      : 'bg-transparent text-[#021202]/75 border-[#021202]/20 hover:border-[#021202]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Asymmetrical Masonry-Style Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {filteredProjects.map((project, idx) => {
              const spanClass =
                filteredProjects.length === 1
                  ? 'md:col-span-12 aspect-[16/8]'
                  : idx % 4 === 0
                    ? 'md:col-span-7 aspect-[16/10]'
                    : idx % 4 === 1
                      ? 'md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[340px]'
                      : idx % 4 === 2
                        ? 'md:col-span-5 aspect-[4/3]'
                        : 'md:col-span-7 aspect-[16/10]';

              return (
                <article
                  key={project.slug}
                  className={`group relative cursor-pointer ${spanClass}`}
                  onClick={() => onNavigate(`/projects/${project.slug}`)}
                >
                  <IndustrialImage
                    src={project.image}
                    alt={project.imageAlt}
                    objectPosition={project.imagePosition}
                    scrim="bottom"
                    className="w-full h-full"
                    imgClassName="group-hover:scale-105"
                  >
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex flex-col justify-end text-[#EFF1ED]">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#BCBD8B]">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.environment.split('·')[0].trim()}</span>
                      </div>
                      <div className="mt-2 flex items-end justify-between gap-4">
                        <h3 className="text-xl sm:text-2xl font-bold leading-snug text-[#EFF1ED] max-w-lg">
                          {project.title}
                        </h3>
                        <span className="w-10 h-10 flex items-center justify-center bg-[#021202]/80 border border-[#BCBD8B]/40 text-[#EFF1ED] group-hover:bg-[#99120B] group-hover:border-[#99120B] transition-colors shrink-0">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </IndustrialImage>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 8 – WHY PROFESSIONAL PROJECT TEAMS CHOOSE US                */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#021202] text-[#EFF1ED] border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Editorial Anchor */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="font-mono text-xs text-[#BCBD8B] mb-3">
                  07. Operational Standards
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-[#EFF1ED]">
                  BUILT AROUND YOUR PROJECT REQUIREMENTS.
                </h2>
                <p className="mt-5 text-base text-[#EFF1ED]/75 leading-relaxed">
                  Contractors, facility directors, and civil engineers work with us because we treat every lift as a coordinated engineering task rather than a simple equipment drop-off.
                </p>
              </div>

              <IndustrialImage
                src={IMAGES.warehouse}
                alt="Crane crew and site coordinators aligning heavy equipment onto transport"
                objectPosition="center center"
                scrim="subtle"
                className="aspect-[16/10] w-full border border-[#717744]/40"
              />
            </div>

            {/* Right Clean Hairline Architectural Statement Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#717744]/35">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="p-7 sm:p-8 border-r border-b border-[#717744]/35 hover:bg-[#717744]/12 transition-colors"
                >
                  <span className="font-mono text-xs text-[#BCBD8B] tabular-nums">
                    {pillar.index}.
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-[#EFF1ED]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#EFF1ED]/75 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 9 – SAFETY AND OPERATIONAL RESPONSIBILITY                   */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#EFF1ED] border-b border-[#021202]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-[#717744] mb-3">
                08. Safety &amp; Operational Discipline
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-[#021202]">
                EVERY LIFT DESERVES CAREFUL CONSIDERATION.
              </h2>
              <p className="mt-5 text-base text-[#021202]/75 leading-relaxed max-w-xl">
                Safe lifting outcomes stem from methodical preparation, realistic site assessment, and disciplined adherence to applicable operational procedures before a load leaves the ground.
              </p>

              <div className="mt-8 bg-[#BCBD8B]/20 border border-[#717744]/30 p-5 sm:p-6">
                <CraneBlueprintDiagram variant="light" className="w-full h-auto" />
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/safety')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#021202] border-b border-[#021202] pb-1 hover:text-[#99120B] hover:border-[#99120B] transition-colors"
                >
                  <span>Read Our Safety &amp; Operational Practices</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <IndustrialImage
                src={IMAGES.crawler}
                alt="Rigging crew guiding a precast concrete bridge section under careful crane supervision"
                objectPosition="25% 58%"
                scrim="none"
                className="aspect-[16/9] w-full"
              />

              <div className="divide-y divide-[#021202]/12 border-t border-b border-[#021202]/12">
                {SAFETY_PRINCIPLES.map((item) => (
                  <div key={item.index} className="py-4 grid grid-cols-12 gap-4 items-baseline">
                    <span className="col-span-2 sm:col-span-1 font-mono text-xs text-[#99120B] tabular-nums">
                      {item.index}.
                    </span>
                    <div className="col-span-10 sm:col-span-11">
                      <h3 className="text-base font-bold text-[#021202]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#021202]/75 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 10 – CUSTOMER EXPERIENCE AND TESTIMONIALS                   */}
      {/* =================================================================== */}
      <section className="relative py-20 lg:py-28 bg-[#021202] text-[#EFF1ED] overflow-hidden border-b border-[#717744]/30">
        {/* Subtle Architectural Background Image behind Heavy Scrim */}
        <div className="pointer-events-none absolute inset-0 opacity-18">
          <img
            src={IMAGES.crawler}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#021202]/80" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-xs text-[#BCBD8B] mb-3">
                09. Client Relationships
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#EFF1ED]">
                PROFESSIONAL SERVICE. STRONG WORKING RELATIONSHIPS.
              </h2>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIdx(
                    (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                aria-label="Previous testimonial"
                className="w-11 h-11 flex items-center justify-center border border-[#BCBD8B]/35 text-[#EFF1ED] hover:bg-[#717744] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="font-mono text-xs text-[#BCBD8B] tabular-nums px-2">
                0{testimonialIdx + 1} / 0{TESTIMONIALS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                }
                aria-label="Next testimonial"
                className="w-11 h-11 flex items-center justify-center border border-[#BCBD8B]/35 text-[#EFF1ED] hover:bg-[#717744] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="bg-[#021202]/85 backdrop-blur-sm border border-[#717744]/40 p-8 sm:p-12 lg:p-16">
            <blockquote className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-medium leading-[1.32] text-[#EFF1ED] max-w-4xl">
              “{activeTestimonial.quote}”
            </blockquote>

            <div className="mt-10 pt-8 border-t border-[#717744]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-base font-bold text-[#EFF1ED]">
                  {activeTestimonial.author}
                </p>
                <p className="mt-1 text-sm text-[#BCBD8B]">
                  {activeTestimonial.role} · {activeTestimonial.organization}
                </p>
              </div>
              <p className="font-mono text-xs text-[#EFF1ED]/65">
                Scope: {activeTestimonial.projectContext}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 11 – FREQUENTLY ASKED QUESTIONS                             */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#EFF1ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <p className="font-mono text-xs text-[#717744] mb-3">
                10. Frequently Asked Questions
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08] text-[#021202]">
                NEED HELP PLANNING YOUR NEXT LIFT?
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#021202]/75 leading-relaxed">
                Straightforward answers to common questions about crane hire, site preparation, industrial machinery lifting, and quote requirements.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/request-quote')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors"
                >
                  <span>Discuss Your Lifting Brief</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/faqs')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#021202]/25 text-[#021202] text-sm font-semibold hover:border-[#021202] transition-colors"
                >
                  <span>View All FAQs</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#021202]/15 border-t border-b border-[#021202]/15">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question} className="py-1">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-6 text-left group"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[#717744] tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span className="text-base sm:text-lg font-semibold text-[#021202] group-hover:text-[#99120B] transition-colors">
                          {faq.question}
                        </span>
                      </span>
                      <span className="w-8 h-8 flex items-center justify-center border border-[#021202]/20 text-[#021202] shrink-0">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-6 pl-9 pr-4 text-sm sm:text-base text-[#021202]/75 leading-relaxed max-w-3xl">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 12 – HIGH-IMPACT FINAL ENQUIRY SECTION                      */}
      {/* =================================================================== */}
      <section className="relative bg-[#021202] text-[#EFF1ED] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMAGES.crawler}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#021202] via-[#021202]/90 to-[#021202]/65" />
        </div>

        {/* Subtle Animated Lifting Cable Graphic */}
        <div className="pointer-events-none absolute top-0 right-16 hidden lg:block opacity-85">
          <LiftingCableGraphic className="w-16 h-64 animate-cable-sway" strokeColor="#BCBD8B" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[#BCBD8B] mb-4">
              Start Your Project Coordination
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.04] text-[#EFF1ED]">
              LET&apos;S PLAN YOUR NEXT LIFTING PROJECT.
            </h2>
            <p className="mt-6 text-base sm:text-lg text-[#EFF1ED]/80 leading-relaxed max-w-2xl">
              Tell us about your lifting requirements and connect with our team to discuss a suitable crane rental solution.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/request-quote')}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#99120B] text-[#EFF1ED] text-sm font-bold hover:bg-[#7f0e08] transition-colors whitespace-nowrap"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2.5 px-8 py-4 border border-[#BCBD8B]/50 text-[#EFF1ED] text-sm font-semibold hover:bg-[#717744]/25 transition-colors whitespace-nowrap"
              >
                <span>Contact Our Team</span>
                <ArrowUpRight className="w-4 h-4 text-[#BCBD8B]" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
