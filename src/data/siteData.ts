import crawlerImg from '../assets/images/crawler_crane_infrastructure_1795274136313.jpg';
import structuralImg from '../assets/images/structural_steel_installation_1795274133966.jpg';
import warehouseImg from '../assets/images/warehouse_heavy_loading_1795274135231.jpg';

export const IMAGES = {
  crawler: crawlerImg,
  structural: structuralImg,
  warehouse: warehouseImg,
} as const;

export const COMPANY_INFO = {
  name: 'Kestrel Crane & Lift',
  shortName: 'Kestrel Crane',
  phoneDisplay: '+1 (800) 555-0194',
  phoneHref: 'tel:+18005550194',
  email: 'dispatch@kestrelcranelift.com',
  location: '420 Industrial Parkway, Yard B · Regional Operations Hub',
  hours: 'Project Dispatch & Scheduling: Monday – Saturday, 06:00 – 19:00',
  description:
    'Kestrel Crane & Lift provides disciplined crane rental and heavy lifting support for construction contractors, industrial facilities, infrastructure developers, and machinery installation teams.',
};

export type ServiceIconKey =
  | 'materials'
  | 'machinery'
  | 'loading'
  | 'structural'
  | 'relocation'
  | 'infrastructure'
  | 'warehouse'
  | 'positioning';

export type ServiceLayoutVariant =
  | 'diagonal-split'
  | 'blueprint-band'
  | 'architectural-frame'
  | 'staggered-editorial'
  | 'monolith-header'
  | 'panoramic-civil'
  | 'factory-grid'
  | 'precision-ledger';

export interface ServiceItem {
  slug: string;
  index: string;
  shortTitle: string;
  pageTitle: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  introLead: string;
  introBody: string;
  image: string;
  imagePosition: string;
  imageAlt: string;
  icon: ServiceIconKey;
  layoutVariant: ServiceLayoutVariant;
  typicalApplications: { title: string; detail: string }[];
  projectRequirements: { label: string; detail: string }[];
  relatedSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'heavy-construction-material-lifting',
    index: '01',
    shortTitle: 'Lifting Heavy Construction Materials',
    pageTitle: 'Heavy Construction Material Lifting',
    seoTitle: 'Heavy Construction Material Lifting Services | Kestrel Crane & Lift',
    seoDescription:
      'Reliable crane rental and heavy construction material lifting for precast panels, steel bundles, timber trusses, and concrete formwork on active build sites.',
    summary:
      'Support construction projects that require the movement and positioning of heavy building materials.',
    introLead:
      'Keeping vertical and horizontal material flow on schedule demands crane capacity matched accurately to load weight, radius, and site access.',
    introBody:
      'We support general contractors and site superintendents with structured crane hire for hoisting precast concrete sections, rebar bundles, curtain wall frames, roofing units, and timber structures across constrained and wide-open build environments.',
    image: IMAGES.structural,
    imagePosition: 'center 35%',
    imageAlt: 'Hydraulic mobile crane lifting heavy structural construction materials onto an active commercial building deck',
    icon: 'materials',
    layoutVariant: 'diagonal-split',
    typicalApplications: [
      {
        title: 'Precast Concrete Panels & Slabs',
        detail: 'Controlled hoisting from delivery trailers directly to structural staging zones or installation lines.',
      },
      {
        title: 'Structural Steel & Rebar Bundles',
        detail: 'High-cycle hoisting to elevated floor plates with coordinated laydown sequencing.',
      },
      {
        title: 'Mechanical & HVAC Rooftop Assemblies',
        detail: 'Long-radius placement over completed building envelopes with planned outrigger distribution.',
      },
      {
        title: 'Timber Trusses & Architectural Facades',
        detail: 'Balanced multi-point rigging support to protect surface finishes and structural geometry.',
      },
    ],
    projectRequirements: [
      {
        label: 'Load Mass & Dimensions',
        detail: 'Confirmed weight of the heaviest pick, lifting lug positions, and overall envelope dimensions.',
      },
      {
        label: 'Reach & Elevation Profile',
        detail: 'Horizontal radius from crane centerline to set point alongside required hook height and parapet clearance.',
      },
      {
        label: 'Ground Bearing & Access',
        detail: 'Surface type, underground utilities, outrigger pad area, and approach clearance for carrier entry.',
      },
      {
        label: 'Site Coordination Window',
        detail: 'Delivery trailer arrival windows, street or lane permits, and site crane-control contacts.',
      },
    ],
    relatedSlugs: ['structural-component-installation', 'loading-and-unloading-equipment', 'infrastructure-project-lifting-support'],
    faqs: [
      {
        question: 'Can crane setups accommodate tight urban construction perimeters?',
        answer:
          'Yes. During project review we assess site entry dimensions, outrigger spread options, and boom configurations to determine a practical crane class for confined plots.',
      },
      {
        question: 'Should material delivery trucks arrive before or after crane setup?',
        answer:
          'We coordinate arrival timing with your site supervisor so crane positioning and outrigger stabilization are completed prior to offload sequencing.',
      },
    ],
  },
  {
    slug: 'industrial-machinery-moving',
    index: '02',
    shortTitle: 'Moving Industrial Machinery',
    pageTitle: 'Industrial Machinery Moving',
    seoTitle: 'Industrial Machinery Moving & Heavy Lifting | Kestrel Crane & Lift',
    seoDescription:
      'Disciplined industrial machinery moving services supporting plant upgrades, press transfers, turbine handling, and heavy production line moves.',
    summary:
      'Assist with moving industrial machinery between designated locations.',
    introLead:
      'High-value manufacturing assets require calm, methodical lifting sequences where center of gravity and clearance tolerances drive every movement.',
    introBody:
      'Our team works alongside plant engineers and maintenance managers to lift, transfer, and stage heavy presses, CNC centers, injection molding units, industrial compressors, and processing vessels between bays, yards, or transport vehicles.',
    image: IMAGES.warehouse,
    imagePosition: '60% 45%',
    imageAlt: 'Heavy mobile crane transferring an industrial generator unit using a spreader bar and certified slings',
    icon: 'machinery',
    layoutVariant: 'blueprint-band',
    typicalApplications: [
      {
        title: 'Production Line Reconfigurations',
        detail: 'Lifting and transferring heavy processing machinery during scheduled facility turnarounds.',
      },
      {
        title: 'Generators, Turbines & Transformers',
        detail: 'Balanced spreader-bar lifting for asymmetrical power generation and electrical units.',
      },
      {
        title: 'CNC & Stamping Press Transfers',
        detail: 'Careful lifting from concrete pads to heavy-haul trailers or adjacent plant bays.',
      },
      {
        title: 'Vessel & Tank Movement',
        detail: 'Coordinated single or dual-crane picks for cylindrical industrial storage and processing vessels.',
      },
    ],
    projectRequirements: [
      {
        label: 'Manufacturer Lifting Points',
        detail: 'OEM lifting diagrams, certified anchor lugs, and center-of-gravity documentation where available.',
      },
      {
        label: 'Overhead & Doorway Clearances',
        detail: 'Internal bay heights, overhead crane beams, piping obstructions, and portal door measurements.',
      },
      {
        label: 'Floor Slab Loading Limits',
        detail: 'Confirmed slab thickness or utility trench locations along crane travel and outrigger paths.',
      },
      {
        label: 'Shutdown Schedule',
        detail: 'Defined plant isolation times and rigging crew coordination windows.',
      },
    ],
    relatedSlugs: ['machinery-installation-and-positioning', 'heavy-equipment-relocation', 'factory-and-warehouse-material-handling'],
    faqs: [
      {
        question: 'Can you review OEM rigging drawings before quoting?',
        answer:
          'Yes. You can attach machine specifications, dimensional drawings, or site photos directly through our Request a Quote page so our team reviews lifting geometry early.',
      },
      {
        question: 'Do you coordinate with plant maintenance and millwright contractors?',
        answer:
          'Yes. Clear alignment between crane operation, mechanical decoupling, and transport crews is part of our standard pre-lift preparation.',
      },
    ],
  },
  {
    slug: 'loading-and-unloading-equipment',
    index: '03',
    shortTitle: 'Loading and Unloading Equipment',
    pageTitle: 'Loading and Unloading Equipment',
    seoTitle: 'Heavy Equipment Loading and Unloading Crane Services | Kestrel Crane & Lift',
    seoDescription:
      'Efficient crane rental for loading and unloading heavy equipment, industrial crates, transformers, and oversized freight from flatbeds and low-loaders.',
    summary:
      'Provide lifting support for loading and unloading heavy equipment.',
    introLead:
      'Reliable crane availability at the moment heavy transport arrives keeps haulage demurrage low and keeps your laydown yard moving safely.',
    introBody:
      'We provide responsive crane support for offloading arriving heavy machinery, containerized industrial skids, structural steel deliveries, and prefabricated plant modules onto site foundations or staging areas, as well as loading equipment for outbound transit.',
    image: IMAGES.warehouse,
    imagePosition: 'center center',
    imageAlt: 'All-terrain crane stationed on outriggers loading heavy industrial machinery onto a multi-axle flatbed truck',
    icon: 'loading',
    layoutVariant: 'architectural-frame',
    typicalApplications: [
      {
        title: 'Flatbed & Low-Loader Offloading',
        detail: 'Direct crane-to-pad or crane-to-laydown transfers for oversized industrial freight.',
      },
      {
        title: 'Export Crates & Skidded Modules',
        detail: 'Spreader-beam handling designed to protect crated machinery and prevent sling compression.',
      },
      {
        title: 'Site Fleet & Plant Mobilization',
        detail: 'Loading and unloading auxiliary site equipment, ballast, and modular site cabins.',
      },
      {
        title: 'Port, Rail & Logistics Yard Transfers',
        detail: 'Coordinated crane support for transloading heavy cargo between transport modes.',
      },
    ],
    projectRequirements: [
      {
        label: 'Trailer Deck Height & Approach',
        detail: 'Type of transport vehicle, side-access room, and straight-line staging space for trailers.',
      },
      {
        label: 'Package Weight & Rigging Type',
        detail: 'Gross shipment weight, lifting eyes or fork pockets, and any fragile external components.',
      },
      {
        label: 'Staging Surface Preparation',
        detail: 'Level timber dunnage, crib blocks, or foundation readiness at the final offload zone.',
      },
      {
        label: 'Confirmed Delivery Slot',
        detail: 'Haulier arrival window and on-site contact to synchronize mobilization.',
      },
    ],
    relatedSlugs: ['factory-and-warehouse-material-handling', 'heavy-construction-material-lifting', 'industrial-machinery-moving'],
    faqs: [
      {
        question: 'Can we book a crane for a single scheduled truck offload?',
        answer:
          'Yes. We support single-day scheduled offloads as well as multi-day staging campaigns depending on your delivery manifest.',
      },
      {
        question: 'What if the load has an offset center of gravity?',
        answer:
          'Identifying asymmetric weights ahead of time allows appropriate spreader bars, adjustable chain assemblies, or multi-leg rigging gear to be planned.',
      },
    ],
  },
  {
    slug: 'structural-component-installation',
    index: '04',
    shortTitle: 'Installing Structural Components',
    pageTitle: 'Structural Component Installation',
    seoTitle: 'Structural Component Installation & Steel Erection Crane Hire | Kestrel Crane & Lift',
    seoDescription:
      'Precision crane hire supporting structural steel erection, precast beams, bridge sections, roof trusses, and heavy architectural components.',
    summary:
      'Support the positioning and installation of structural elements during construction.',
    introLead:
      'Structural erection relies on steady boom control, smooth hoist modulation, and clear communication with steelwork and concrete crews.',
    introBody:
      'From primary steel columns and long-span roof trusses to architectural precast elements and elevated walkways, we supply crane rental configurations suited to accurate holding, alignment, and bolting operations.',
    image: IMAGES.structural,
    imagePosition: 'center 25%',
    imageAlt: 'Mobile crane holding a long structural steel I-beam in position for ironworkers on a multi-story building frame',
    icon: 'structural',
    layoutVariant: 'staggered-editorial',
    typicalApplications: [
      {
        title: 'Structural Steel Columns & Girders',
        detail: 'Controlled hoisting and steady holding while erection crews secure primary connections.',
      },
      {
        title: 'Precast Beams, Stairs & Core Panels',
        detail: 'Accurate placement aligned with structural engineer erection sequences.',
      },
      {
        title: 'Long-Span Roof Trusses & Canopies',
        detail: 'Extended boom and jib reach configurations for commercial, retail, and industrial roofs.',
      },
      {
        title: 'Elevated Bridges & Mezzanine Frames',
        detail: 'Coordinated installation across active construction footprints and utility corridors.',
      },
    ],
    projectRequirements: [
      {
        label: 'Erection Sequence & Pick List',
        detail: 'Member weights, lengths, pick order, and target elevations across the structure.',
      },
      {
        label: 'Working Radius Across Bays',
        detail: 'Whether lifts are completed from one setup pad or require planned crane relocations.',
      },
      {
        label: 'Wind & Weather Considerations',
        detail: 'Sail area of large panels or trusses and site exposure conditions during installation.',
      },
      {
        label: 'Crew Communication Protocol',
        detail: 'Designated signallers, radio channels, and steel erection contractor alignment.',
      },
    ],
    relatedSlugs: ['heavy-construction-material-lifting', 'infrastructure-project-lifting-support', 'crane-rental-solutions'],
    faqs: [
      {
        question: 'Can you help evaluate pick radii from structural drawings?',
        answer:
          'Yes. Sharing site plans and heaviest member weights during enquiry helps determine suitable crane class, counterweight setup, and pad positions.',
      },
      {
        question: 'Do you support multi-week structural erection programs?',
        answer:
          'Yes. Both short-duration structural installations and extended phased crane rental schedules can be arranged.',
      },
    ],
  },
  {
    slug: 'heavy-equipment-relocation',
    index: '05',
    shortTitle: 'Relocating Heavy Equipment',
    pageTitle: 'Heavy Equipment Relocation',
    seoTitle: 'Heavy Equipment Relocation & Site Transfer Services | Kestrel Crane & Lift',
    seoDescription:
      'Structured crane support for relocating heavy equipment across industrial plants, commercial estates, and multi-phase construction yards.',
    summary:
      'Assist with moving heavy equipment within industrial and commercial project environments.',
    introLead:
      'Relocating heavy operational equipment across live commercial or industrial sites calls for careful route planning and minimal operational disruption.',
    introBody:
      'Whether transferring backup power systems, chillers, industrial mixers, or heavy site plant from an existing pad to a newly constructed zone, we coordinate the lifting stages cleanly with your site facilities and project management teams.',
    image: IMAGES.warehouse,
    imagePosition: '30% 60%',
    imageAlt: 'Heavy crane outriggers stabilized on mats while relocating an industrial power unit across a facility yard',
    icon: 'relocation',
    layoutVariant: 'monolith-header',
    typicalApplications: [
      {
        title: 'Plant & Commercial Utility Relocations',
        detail: 'Moving chillers, boilers, switchrooms, and standby generators to upgraded enclosures.',
      },
      {
        title: 'Yard & Compound Re-Staging',
        detail: 'Repositioning heavy equipment inventories and fabrication jigs across industrial estates.',
      },
      {
        title: 'Multi-Site Asset Transfers',
        detail: 'Coordinated lift-out at the origin facility and placement at the receiving site.',
      },
      {
        title: 'Temporary Relocation During Civil Works',
        detail: 'Safe removal and reinstallation of heavy plant while foundation or paving work proceeds.',
      },
    ],
    projectRequirements: [
      {
        label: 'Origin & Destination Surveys',
        detail: 'Access geometry, ground conditions, and overhead obstructions at both lift and set points.',
      },
      {
        label: 'Decommissioning Readiness',
        detail: 'Confirmation that electrical, fluid, and anchor bolt disconnections are completed prior to lift.',
      },
      {
        label: 'Weight Verification',
        detail: 'Verified dry or operational weight including skid frames, fluids, or attached enclosures.',
      },
      {
        label: 'Site Traffic Management',
        detail: 'Exclusion zones and access scheduling around active commercial or industrial traffic.',
      },
    ],
    relatedSlugs: ['industrial-machinery-moving', 'loading-and-unloading-equipment', 'machinery-installation-and-positioning'],
    faqs: [
      {
        question: 'Can both the pick-up site and receiving site be supported on the same schedule?',
        answer:
          'Yes. We coordinate crane scheduling across origin and destination zones so equipment transfers occur in a continuous, predictable sequence.',
      },
      {
        question: 'What preparation is needed before the crane arrives?',
        answer:
          'All mechanical anchors, service connections, and surrounding access obstacles should be cleared and verified by the site team ahead of mobilization.',
      },
    ],
  },
  {
    slug: 'infrastructure-project-lifting-support',
    index: '06',
    shortTitle: 'Supporting Infrastructure Projects',
    pageTitle: 'Infrastructure Project Lifting Support',
    seoTitle: 'Infrastructure Project Crane Rental & Civil Lifting Support | Kestrel Crane & Lift',
    seoDescription:
      'Heavy crane rental and lifting support for civil engineering, bridges, culverts, utilities, drainage, and public infrastructure projects.',
    summary:
      'Provide crane rental and lifting support for infrastructure-related activities.',
    introLead:
      'Civil engineering works operate on demanding terrain, strict possession windows, and tight technical tolerances.',
    introBody:
      'We support civil contractors and infrastructure developers with crawler and mobile crane solutions for bridge girders, precast culverts, retaining walls, pipeline chambers, substation equipment, and highway structures.',
    image: IMAGES.crawler,
    imagePosition: 'center 45%',
    imageAlt: 'Heavy lattice-boom crawler crane hoisting a precast concrete bridge girder on a civil infrastructure project',
    icon: 'infrastructure',
    layoutVariant: 'panoramic-civil',
    typicalApplications: [
      {
        title: 'Bridge Beams & Precast Culverts',
        detail: 'High-capacity heavy picks supporting road, rail, and waterway crossings.',
      },
      {
        title: 'Water, Drainage & Utility Chambers',
        detail: 'Controlled lowering of heavy concrete manholes, pump stations, and valve assemblies into excavations.',
      },
      {
        title: 'Substation & Energy Infrastructure',
        detail: 'Careful lifting of transformers, switchgear modules, and steel transmission gantries.',
      },
      {
        title: 'Temporary Works & Shoring Handling',
        detail: 'Hoisting piling frames, heavy steel trench boxes, and structural falsework.',
      },
    ],
    projectRequirements: [
      {
        label: 'Geotechnical & Pad Conditions',
        detail: 'Ground bearing assessments, crane mat requirements, and slope or embankment setbacks.',
      },
      {
        label: 'Excavation Edge Setbacks',
        detail: 'Required standoff distances from shored trenches, abutments, or water edges.',
      },
      {
        label: 'Possession & Access Windows',
        detail: 'Nighttime or weekend road closures, escort logistics, and project safety briefings.',
      },
      {
        label: 'Crane Assembly Footprint',
        detail: 'Space allocated for counterweight staging or lattice boom assembly where crawler cranes apply.',
      },
    ],
    relatedSlugs: ['structural-component-installation', 'heavy-construction-material-lifting', 'heavy-equipment-relocation'],
    faqs: [
      {
        question: 'When is a crawler crane preferable to a mobile crane on infrastructure works?',
        answer:
          'Crawler cranes are often suited to extended site durations, soft or prepared civil pads, and pick-and-carry requirements along project corridors, subject to site review.',
      },
      {
        question: 'Can you work within scheduled highway or utility possession windows?',
        answer:
          'Yes. Early coordination allows mobilization, setup, and lift execution to align with planned civil possession periods.',
      },
    ],
  },
  {
    slug: 'factory-and-warehouse-material-handling',
    index: '07',
    shortTitle: 'Handling Materials at Factories and Warehouses',
    pageTitle: 'Factory and Warehouse Material Handling',
    seoTitle: 'Factory & Warehouse Heavy Material Handling Crane Services | Kestrel Crane & Lift',
    seoDescription:
      'Specialized crane lifting and material handling support for factories, manufacturing plants, distribution centers, and industrial warehouses.',
    summary:
      'Support material handling requirements in manufacturing, factory and warehouse environments.',
    introLead:
      'When factory stock, dies, racking modules, or heavy fabrications exceed forklift or overhead gantry capacity, structured mobile lifting bridges the gap.',
    introBody:
      'We assist warehouse operators, metal fabricators, and manufacturing facilities with planned crane support for handling steel coils, heavy dies, modular warehouse installations, dock transfers, and exterior yard stockpiles.',
    image: IMAGES.warehouse,
    imagePosition: '70% 35%',
    imageAlt: 'Heavy crane performing material handling operations in a paved warehouse and manufacturing logistics yard',
    icon: 'warehouse',
    layoutVariant: 'factory-grid',
    typicalApplications: [
      {
        title: 'Heavy Fabrication & Steel Yard Handling',
        detail: 'Turning, staging, and loading oversized welded assemblies and structural fabrications.',
      },
      {
        title: 'Warehouse Mezzanines & Racking Systems',
        detail: 'Lifting bulk structural steel frames and heavy mechanical conveyors during fit-outs.',
      },
      {
        title: 'Dies, Molds & Tooling Exchanges',
        detail: 'Controlled handling of heavy industrial tooling beyond routine forklift limits.',
      },
      {
        title: 'Bulk Equipment Receiving & Dispatch',
        detail: 'Scheduled crane support at warehouse aprons and external storage yards.',
      },
    ],
    projectRequirements: [
      {
        label: 'Yard & Apron Dimensions',
        detail: 'Available turning radius, dock leveler locations, and overhead canopy heights.',
      },
      {
        label: 'Internal vs. External Lift Scope',
        detail: 'Whether work takes place on exterior concrete aprons or requires compact crane entry indoors.',
      },
      {
        label: 'Operational Workflow Separation',
        detail: 'Coordination with warehouse forklift lanes and loading bay dispatch schedules.',
      },
      {
        label: 'Recurring vs. One-Off Support',
        detail: 'Expected frequency of heavy lifts so scheduling remains predictable.',
      },
    ],
    relatedSlugs: ['loading-and-unloading-equipment', 'industrial-machinery-moving', 'machinery-installation-and-positioning'],
    faqs: [
      {
        question: 'Can you support recurring material handling schedules at a manufacturing yard?',
        answer:
          'Yes. We work with industrial facilities on both scheduled recurring crane support and project-specific heavy handling calls.',
      },
      {
        question: 'How do we prepare our warehouse apron for crane outriggers?',
        answer:
          'Identify any underground drainage runs, inspection covers, or dock edges during project review so crane placement and pad matting can be planned safely.',
      },
    ],
  },
  {
    slug: 'machinery-installation-and-positioning',
    index: '08',
    shortTitle: 'Machinery Installation and Positioning',
    pageTitle: 'Machinery Installation and Positioning',
    seoTitle: 'Machinery Installation & Precision Positioning Crane Services | Kestrel Crane & Lift',
    seoDescription:
      'Accurate crane rental for machinery installation and final positioning onto anchor bolts, plinths, and industrial foundations.',
    summary:
      'Assist with lifting and positioning machinery during installation activities.',
    introLead:
      'Final placement onto anchor bolts and engineered plinths requires fine hoist control, unhurried communication, and dependable lifting geometry.',
    introBody:
      'We partner with OEM installation engineers, industrial contractors, and plant project managers to hoist and align heavy machinery, rooftop plant units, silos, and processing assemblies directly into operational position.',
    image: IMAGES.crawler,
    imagePosition: '35% 55%',
    imageAlt: 'Heavy rigging crew guiding a precision lifted assembly onto concrete structural mounts',
    icon: 'positioning',
    layoutVariant: 'precision-ledger',
    typicalApplications: [
      {
        title: 'Foundation & Anchor-Bolt Placement',
        detail: 'Slow, controlled lowering onto concrete plinths and precision baseplates.',
      },
      {
        title: 'Process Vessels, Hoppers & Silos',
        detail: 'Uprighting and vertical alignment within structural steel framing.',
      },
      {
        title: 'Rooftop & Mechanical Room Plant',
        detail: 'Hoisting chillers, air-handling units, and transformers through roof hatches or onto pads.',
      },
      {
        title: 'OEM Commissioning Support',
        detail: 'Holding and micro-adjusting assemblies while installation engineers verify level and fasteners.',
      },
    ],
    projectRequirements: [
      {
        label: 'Target Elevation & Plinth Spec',
        detail: 'Anchor bolt layout, grout clearances, and exact orientation of machine intake or access panels.',
      },
      {
        label: 'Rigging Headroom',
        detail: 'Vertical distance between hook block, spreader beam, sling length, and structural roof framing.',
      },
      {
        label: 'Component Assembly Sequence',
        detail: 'Order of sub-assemblies when large machines are erected in modular stages.',
      },
      {
        label: 'Installation Team Sign-Off',
        detail: 'Alignment with OEM technicians, millwrights, and site lifting coordinators.',
      },
    ],
    relatedSlugs: ['industrial-machinery-moving', 'heavy-equipment-relocation', 'structural-component-installation'],
    faqs: [
      {
        question: 'Can you assist with multi-stage machinery assembly over several days?',
        answer:
          'Yes. We align crane availability with your installation sequence so base frames, upper housings, and ancillary modules are set in order.',
      },
      {
        question: 'What details help prevent rigging headroom issues during installation?',
        answer:
          'Providing clear hook-to-load dimensions, roof hatch sizes, and structural beam elevations during initial review helps select appropriate low-headroom rigging arrangements.',
      },
    ],
  },
];

export interface EquipmentHotspot {
  id: string;
  x: number;
  y: number;
  label: string;
  detail: string;
}

export interface EquipmentCategory {
  id: string;
  index: string;
  name: string;
  tagline: string;
  summary: string;
  idealFor: string[];
  specs: { label: string; value: string }[];
  image: string;
  imagePosition: string;
  imageAlt: string;
  silhouette: 'mobile' | 'crawler' | 'tower' | 'heavy' | 'industrial' | 'site';
  hotspots: EquipmentHotspot[];
}

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: 'mobile-crane-rental',
    index: '01',
    name: 'Mobile Crane Rental',
    tagline: 'Rapid road mobilization and adaptable hydraulic boom reach',
    summary:
      'Versatile hydraulic mobile cranes suited to commercial construction, single-day machinery offloads, steel erection, and urban sites requiring fast setup and compact carrier travel.',
    idealFor: [
      'Construction material hoisting',
      'Loading & unloading heavy freight',
      'Structural steel & rooftop plant lifts',
    ],
    specs: [
      { label: 'Capacity Class', value: '[Editable: Confirmed fleet tonnage range]' },
      { label: 'Boom Configuration', value: 'Telescopic hydraulic boom + optional fly jib' },
      { label: 'Stabilization', value: 'Variable outrigger footprint with load-spreading mats' },
      { label: 'Mobilization', value: 'Road-going carrier for direct site entry' },
    ],
    image: IMAGES.structural,
    imagePosition: '28% 55%',
    imageAlt: 'Hydraulic mobile crane stationed on outriggers hoisting structural steel',
    silhouette: 'mobile',
    hotspots: [
      {
        id: 'boom',
        x: 34,
        y: 34,
        label: 'Telescopic Boom Assembly',
        detail: 'Variable boom extension matched to working radius and hook height requirements.',
      },
      {
        id: 'hook',
        x: 63,
        y: 22,
        label: 'Hoist Block & Rigging',
        detail: 'Selected sling configuration aligned with load weight and lift point geometry.',
      },
      {
        id: 'outriggers',
        x: 22,
        y: 80,
        label: 'Stabilized Outrigger Base',
        detail: 'Engineered mat distribution assessed against site ground bearing conditions.',
      },
    ],
  },
  {
    id: 'crawler-crane-solutions',
    index: '02',
    name: 'Crawler Crane Solutions',
    tagline: 'High-stability tracked mobility for demanding civil and heavy lifts',
    summary:
      'Lattice and telescopic crawler cranes designed for major infrastructure works, bridge beams, heavy industrial erection, and prolonged operations on prepared civil pads.',
    idealFor: [
      'Bridge girders & civil infrastructure',
      'Heavy precast & structural assembly',
      'Extended multi-phase site programs',
    ],
    specs: [
      { label: 'Capacity Class', value: '[Editable: Confirmed crawler class range]' },
      { label: 'Undercarriage', value: 'Tracked crawler base for distributed ground pressure' },
      { label: 'Boom Type', value: 'Heavy-duty lattice or telescopic configurations' },
      { label: 'Deployment', value: 'Transported & assembled per site engineering plan' },
    ],
    image: IMAGES.crawler,
    imagePosition: '55% 45%',
    imageAlt: 'Heavy lattice-boom crawler crane operating on an infrastructure bridge construction site',
    silhouette: 'crawler',
    hotspots: [
      {
        id: 'lattice',
        x: 49,
        y: 26,
        label: 'Lattice Boom Structure',
        detail: 'High strength-to-weight lattice profile suited to heavy picks at extended radius.',
      },
      {
        id: 'spreader',
        x: 36,
        y: 46,
        label: 'Spreader Beam Interface',
        detail: 'Maintains vertical sling angles across long precast girders and wide loads.',
      },
      {
        id: 'tracks',
        x: 64,
        y: 78,
        label: 'Tracked Undercarriage',
        detail: 'Broad ground contact area supporting controlled positioning on civil work pads.',
      },
    ],
  },
  {
    id: 'tower-crane-support',
    index: '03',
    name: 'Tower Crane Support',
    tagline: 'Coordinated erection, dismantling, and supplementary site lifting',
    summary:
      'Dedicated mobile crane assistance supporting tower crane assembly, climbing, dismantling, and supplementary heavy picks that exceed tower jib limits.',
    idealFor: [
      'Tower crane erection & dismantling',
      'Heavy ground-level plant placement',
      'Multi-story real estate & commercial builds',
    ],
    specs: [
      { label: 'Support Scope', value: 'Assembly, mast section lifts, counter-jib & tear-down' },
      { label: 'Reach Planning', value: 'Matched to tower mast height & street clearance' },
      { label: 'Scheduling', value: 'Coordinated around municipal road & site access slots' },
      { label: 'Fleet Details', value: '[Editable: Confirmed support crane configurations]' },
    ],
    image: IMAGES.structural,
    imagePosition: '60% 30%',
    imageAlt: 'High-reach crane supporting multi-level commercial structural framing',
    silhouette: 'tower',
    hotspots: [
      {
        id: 'jib-clear',
        x: 52,
        y: 20,
        label: 'Elevation Clearance Zone',
        detail: 'Planned hook height for safe slewing over upper structural frames.',
      },
      {
        id: 'deck',
        x: 74,
        y: 48,
        label: 'Upper Deck Coordination',
        detail: 'Synchronized with tower crane swing arcs and site rigging teams.',
      },
    ],
  },
  {
    id: 'heavy-lifting-equipment',
    index: '04',
    name: 'Heavy Lifting Equipment',
    tagline: 'Rigging beams, multi-leg slings, and engineered load control',
    summary:
      'Complementary lifting gear including spreader beams, lifting frames, shackles, and ground distribution mats coordinated with crane selection to protect complex loads.',
    idealFor: [
      'Asymmetrical machinery & transformers',
      'Wide precast or modular steel frames',
      'Delicate industrial housing assemblies',
    ],
    specs: [
      { label: 'Load Distribution', value: 'Spreader bars, equalizing beams & multi-leg rigging' },
      { label: 'Ground Protection', value: 'Heavy-duty outrigger mats & load-spreading pads' },
      { label: 'Verification', value: '[Editable: Confirmed rigging gear inventory]' },
      { label: 'Selection Basis', value: 'Matched to OEM lift points & center of gravity' },
    ],
    image: IMAGES.warehouse,
    imagePosition: '62% 45%',
    imageAlt: 'Heavy lifting spreader frame suspending an industrial generator unit above a flatbed trailer',
    silhouette: 'heavy',
    hotspots: [
      {
        id: 'beam',
        x: 61,
        y: 32,
        label: 'Spreader Frame',
        detail: 'Prevents inward sling compression against machinery enclosures.',
      },
      {
        id: 'load',
        x: 63,
        y: 55,
        label: 'Balanced Load Suspension',
        detail: 'Controlled level orientation prior to lowering onto trailer beds or plinths.',
      },
    ],
  },
  {
    id: 'industrial-lifting-solutions',
    index: '05',
    name: 'Industrial Lifting Solutions',
    tagline: 'Measured precision inside factories, yards, and plant compounds',
    summary:
      'Tailored crane deployment for manufacturing plants, processing facilities, and warehouse yards where tight clearances, floor loading, and downtime discipline matter most.',
    idealFor: [
      'Plant shutdowns & machinery installs',
      'Factory bay & yard transfers',
      'Heavy industrial maintenance lifts',
    ],
    specs: [
      { label: 'Environment', value: 'Manufacturing floors, yards & logistics compounds' },
      { label: 'Clearance Focus', value: 'Low-headroom rigging & compact tail-swing options' },
      { label: 'Planning Input', value: 'Site walkthrough & slab/utility review prior to lift' },
      { label: 'Availability', value: '[Editable: Branch industrial fleet schedule]' },
    ],
    image: IMAGES.warehouse,
    imagePosition: '25% 50%',
    imageAlt: 'Industrial crane positioned within a paved manufacturing and warehouse complex',
    silhouette: 'industrial',
    hotspots: [
      {
        id: 'yard',
        x: 34,
        y: 52,
        label: 'Compact Yard Footprint',
        detail: 'Positioned to preserve essential logistics access lanes during operations.',
      },
      {
        id: 'transport',
        x: 78,
        y: 68,
        label: 'Direct Transport Alignment',
        detail: 'Minimizes swing arc between heavy haulage trailer and staging zone.',
      },
    ],
  },
  {
    id: 'construction-site-crane-support',
    index: '06',
    name: 'Construction Site Crane Support',
    tagline: 'Dependable day-to-day hoisting across active build schedules',
    summary:
      'Flexible short-term and phased crane rental aligned with general contractors, concrete subcontractors, and MEP teams working across commercial and residential sites.',
    idealFor: [
      'General contractor material movement',
      'MEP rooftop equipment placement',
      'Phased structural & facade hoisting',
    ],
    specs: [
      { label: 'Hire Structure', value: 'Single-shift, multi-day, or phased project schedules' },
      { label: 'Site Readiness', value: 'Pre-lift access review & clear communication channel' },
      { label: 'Coordination', value: 'Direct alignment with site superintendents & riggers' },
      { label: 'Fleet Allocation', value: '[Editable: Regional crane availability]' },
    ],
    image: IMAGES.crawler,
    imagePosition: '30% 60%',
    imageAlt: 'Crane operations integrated within an active multi-trade construction site',
    silhouette: 'site',
    hotspots: [
      {
        id: 'corridor',
        x: 72,
        y: 58,
        label: 'Active Site Logistics Corridor',
        detail: 'Coordinated crane swing clearances alongside ongoing civil and trade movements.',
      },
      {
        id: 'crew',
        x: 22,
        y: 78,
        label: 'Receiving Crew Interface',
        detail: 'Clear sightlines and signal coordination at the structural placement deck.',
      },
    ],
  },
];

export interface IndustryItem {
  id: string;
  index: string;
  name: string;
  intro: string;
  applications: string[];
  relatedServiceSlug: string;
  relatedServiceName: string;
  image: string;
  imagePosition: string;
  imageAlt: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'construction-real-estate',
    index: '01',
    name: 'Construction and Real Estate Development',
    intro:
      'Supporting commercial towers, residential complexes, and mixed-use developments with predictable crane scheduling from structural frame through mechanical fit-out.',
    applications: [
      'Structural steel and precast concrete placement',
      'Curtain wall, glazing, and facade hoisting',
      'Rooftop HVAC, chiller, and generator installation',
    ],
    relatedServiceSlug: 'heavy-construction-material-lifting',
    relatedServiceName: 'Heavy Construction Material Lifting',
    image: IMAGES.structural,
    imagePosition: 'center 35%',
    imageAlt: 'Commercial real estate steel frame building with mobile crane hoisting structural beams',
  },
  {
    id: 'infrastructure-civil',
    index: '02',
    name: 'Infrastructure and Civil Engineering',
    intro:
      'Delivering heavy lifting discipline for bridges, highways, drainage culverts, water treatment plants, and public utility corridors.',
    applications: [
      'Precast bridge beams and abutment components',
      'Substation transformers and steel gantries',
      'Heavy concrete culverts and shoring systems',
    ],
    relatedServiceSlug: 'infrastructure-project-lifting-support',
    relatedServiceName: 'Infrastructure Project Lifting Support',
    image: IMAGES.crawler,
    imagePosition: 'center 45%',
    imageAlt: 'Crawler crane hoisting a bridge girder across a civil infrastructure corridor',
  },
  {
    id: 'industrial-manufacturing',
    index: '03',
    name: 'Industrial Manufacturing',
    intro:
      'Assisting plant engineers and production facilities with careful machinery transfers, press replacements, and turnaround lifting support.',
    applications: [
      'CNC centers, presses, and line upgrades',
      'Heavy vessels, boilers, and industrial compressors',
      'Maintenance turnarounds and die handling',
    ],
    relatedServiceSlug: 'industrial-machinery-moving',
    relatedServiceName: 'Industrial Machinery Moving',
    image: IMAGES.warehouse,
    imagePosition: '58% 45%',
    imageAlt: 'Industrial power machinery suspended by spreader bar during plant handling',
  },
  {
    id: 'warehousing-logistics',
    index: '04',
    name: 'Warehousing and Logistics',
    intro:
      'Bridging heavy freight handling gaps at distribution yards, industrial parks, and transloading facilities when cargo exceeds forklift limits.',
    applications: [
      'Heavy flatbed loading and offloading',
      'Skidded machinery and export crate handling',
      'Warehouse racking and mezzanine frame erection',
    ],
    relatedServiceSlug: 'factory-and-warehouse-material-handling',
    relatedServiceName: 'Factory and Warehouse Material Handling',
    image: IMAGES.warehouse,
    imagePosition: 'center center',
    imageAlt: 'Mobile crane loading heavy industrial cargo onto a transport flatbed in a warehouse yard',
  },
  {
    id: 'commercial-developments',
    index: '05',
    name: 'Commercial Developments',
    intro:
      'Providing organized, low-disruption crane operations for retail complexes, hospitals, campuses, and business parks with strict site access rules.',
    applications: [
      'Long-span roof steel and architectural canopies',
      'Building services plant rooms and backup power',
      'Modular commercial extensions and plant replacements',
    ],
    relatedServiceSlug: 'structural-component-installation',
    relatedServiceName: 'Structural Component Installation',
    image: IMAGES.structural,
    imagePosition: '70% 45%',
    imageAlt: 'Multi-story commercial building construction with coordinated structural lifting',
  },
  {
    id: 'machinery-installation-projects',
    index: '06',
    name: 'Machinery Installation Projects',
    intro:
      'Working alongside OEM technicians and mechanical contractors to lower and position high-value industrial machinery directly onto anchor mounts.',
    applications: [
      'Precision plinth and anchor-bolt setting',
      'Multi-stage industrial assembly hoisting',
      'Plant relocation and commissioning support',
    ],
    relatedServiceSlug: 'machinery-installation-and-positioning',
    relatedServiceName: 'Machinery Installation and Positioning',
    image: IMAGES.crawler,
    imagePosition: '25% 65%',
    imageAlt: 'Precision rigging team aligning a heavy component onto concrete structural bearings',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  technicalNote: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand the Requirement',
    description: 'Discuss the project location, lifting needs and equipment requirements.',
    technicalNote: 'Scope intake & project timeline',
  },
  {
    number: '02',
    title: 'Review Project Details',
    description: 'Understand the load, site conditions and operational requirements.',
    technicalNote: 'Weight, radius & ground review',
  },
  {
    number: '03',
    title: 'Discuss the Suitable Solution',
    description: 'Identify the appropriate equipment and rental arrangement based on the project information.',
    technicalNote: 'Crane class & rigging match',
  },
  {
    number: '04',
    title: 'Coordinate the Operation',
    description: 'Coordinate the lifting arrangement with the relevant project team.',
    technicalNote: 'Access, staging & site alignment',
  },
  {
    number: '05',
    title: 'Complete the Lifting Activity',
    description: 'Carry out the agreed lifting activity in accordance with applicable operational and safety procedures.',
    technicalNote: 'Disciplined execution & closeout',
  },
];

export type ProjectCategory =
  | 'All Projects'
  | 'Construction Material Lifting'
  | 'Industrial Machinery Movement'
  | 'Structural Installation'
  | 'Heavy Equipment Relocation'
  | 'Warehouse Equipment Handling'
  | 'Infrastructure Project Support';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Construction Material Lifting',
  'Industrial Machinery Movement',
  'Structural Installation',
  'Heavy Equipment Relocation',
  'Warehouse Equipment Handling',
  'Infrastructure Project Support',
];

export interface ProjectCase {
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  environment: string;
  summary: string;
  challenge: string;
  approach: string;
  equipmentUsed: string;
  relatedServiceSlug: string;
  image: string;
  imagePosition: string;
  imageAlt: string;
  aspectClass: string;
}

export const PROJECTS: ProjectCase[] = [
  {
    slug: 'river-corridor-precast-bridge-girder-lift',
    title: 'River Corridor Precast Bridge Girder Placement',
    category: 'Infrastructure Project Support',
    environment: 'Civil Bridge Crossing · Active Embankment Corridor',
    summary:
      'Heavy lattice crawler crane deployment supporting the hoisting and abutment placement of precast concrete bridge beams.',
    challenge:
      'Setting long-span precast bridge girders over prepared concrete piers while preserving adjacent civil logistics access along the viaduct.',
    approach:
      'Configured a tracked crawler crane on stabilized ground pads with a balanced spreader beam to maintain controlled sling geometry across the girder length.',
    equipmentUsed: 'Lattice-Boom Crawler Crane & Spreader Assembly (Exact model confirmed per project archive)',
    relatedServiceSlug: 'infrastructure-project-lifting-support',
    image: IMAGES.crawler,
    imagePosition: 'center 45%',
    imageAlt: 'Crawler crane placing a precast concrete bridge girder onto concrete piers',
    aspectClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    slug: 'commercial-steel-frame-beam-erection',
    title: 'Multi-Level Commercial Structural Steel Erection',
    category: 'Structural Installation',
    environment: 'Commercial Development · Active Multi-Trade Site',
    summary:
      'Mobile crane support lifting primary steel I-beams to upper floor levels in direct coordination with steel erection crews.',
    challenge:
      'Working within a busy construction perimeter while maintaining clear reach over erected lower steelwork to set upper-level roof beams.',
    approach:
      'Positioned a hydraulic mobile crane on full outrigger matting along the primary site corridor, executing sequenced picks aligned with ironworker bolting teams.',
    equipmentUsed: 'Hydraulic Mobile Crane & Synthetic/Wire Rigging (Project specifications editable)',
    relatedServiceSlug: 'structural-component-installation',
    image: IMAGES.structural,
    imagePosition: 'center 35%',
    imageAlt: 'Hydraulic mobile crane hoisting a steel beam toward an upper commercial frame',
    aspectClass: 'md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    slug: 'industrial-generator-flatbed-transfer',
    title: 'Industrial Power Generator Loading & Transfer',
    category: 'Industrial Machinery Movement',
    environment: 'Industrial Yard · Logistics Apron',
    summary:
      'Balanced crane transfer of a heavy industrial generator assembly onto a multi-axle flatbed transport vehicle.',
    challenge:
      'Handling an asymmetrical enclosed generator skid without inducing lateral sling pressure against external housing panels.',
    approach:
      'Utilized a rigid rectangular spreader frame suspended from a mobile crane stationed directly parallel to the haulage trailer to minimize swing radius.',
    equipmentUsed: 'All-Terrain Mobile Crane & Four-Point Spreader Frame',
    relatedServiceSlug: 'industrial-machinery-moving',
    image: IMAGES.warehouse,
    imagePosition: '60% 45%',
    imageAlt: 'Mobile crane lifting an industrial generator onto a heavy transport trailer',
    aspectClass: 'md:col-span-5 aspect-[4/3]',
  },
  {
    slug: 'commercial-rooftop-material-staging',
    title: 'Elevated Building Deck Material Hoisting',
    category: 'Construction Material Lifting',
    environment: 'Commercial Build · Perimeter Outrigger Pad',
    summary:
      'Coordinated hoisting of heavy structural and mechanical building materials onto elevated commercial floor plates.',
    challenge:
      'Delivering heavy material packages across an extended horizontal reach while maintaining strict exclusion zones around active perimeter trades.',
    approach:
      'Reviewed load weights and delivery intervals ahead of shift start, establishing dedicated ground signallers and pre-cleared laydown zones on the upper deck.',
    equipmentUsed: 'Telescopic Mobile Crane (Fleet allocation configurable)',
    relatedServiceSlug: 'heavy-construction-material-lifting',
    image: IMAGES.structural,
    imagePosition: '20% 45%',
    imageAlt: 'Mobile crane staged on outrigger mats lifting construction materials to elevated decks',
    aspectClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    slug: 'warehouse-apron-heavy-freight-handling',
    title: 'Logistics Park Heavy Freight Offloading',
    category: 'Warehouse Equipment Handling',
    environment: 'Distribution & Manufacturing Compound',
    summary:
      'Scheduled yard crane support for loading and unloading oversized industrial units beyond warehouse forklift capacity.',
    challenge:
      'Keeping warehouse traffic lanes functional while executing heavy trailer transloading on an active paved compound.',
    approach:
      'Mapped outrigger placement away from yard drainage runs and synchronized trailer pull-through slots so offloading proceeded cleanly without congestion.',
    equipmentUsed: 'Mobile Crane with Outrigger Load Mats & Rigging Gear',
    relatedServiceSlug: 'factory-and-warehouse-material-handling',
    image: IMAGES.warehouse,
    imagePosition: '30% 55%',
    imageAlt: 'Crane stationed in a warehouse yard managing heavy equipment loading',
    aspectClass: 'md:col-span-6 aspect-[4/3]',
  },
  {
    slug: 'civil-site-plant-relocation-support',
    title: 'Phased Heavy Plant Relocation on Civil Works',
    category: 'Heavy Equipment Relocation',
    environment: 'Infrastructure & Industrial Staging Compound',
    summary:
      'Methodical lifting and repositioning of heavy project equipment across shifting construction zones.',
    challenge:
      'Relocating heavy auxiliary equipment between working pads as civil foundation phases progressed across uneven terrain.',
    approach:
      'Evaluated ground bearing stability at both origin and receiving zones, coordinating crane movement and rigging crews to complete transfers during scheduled work windows.',
    equipmentUsed: 'Heavy Mobile / Crawler Support (Verified per job record)',
    relatedServiceSlug: 'heavy-equipment-relocation',
    image: IMAGES.crawler,
    imagePosition: '70% 60%',
    imageAlt: 'Heavy crane supporting equipment movement along an active infrastructure work zone',
    aspectClass: 'md:col-span-6 aspect-[4/3]',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    index: '01',
    title: 'Project-Focused Service',
    detail:
      'Every enquiry starts with your actual site constraints, load weights, and schedule—never a generic equipment recommendation.',
  },
  {
    index: '02',
    title: 'Multiple Lifting Applications',
    detail:
      'From structural steel and precast construction materials to factory machinery positioning and civil bridge support.',
  },
  {
    index: '03',
    title: 'Industrial and Construction Support',
    detail:
      'Practical experience working alongside site superintendents, civil engineers, plant managers, and millwright teams.',
  },
  {
    index: '04',
    title: 'Professional Coordination',
    detail:
      'Structured pre-lift alignment on access routes, outrigger pads, trailer staging, and site communication protocols.',
  },
  {
    index: '05',
    title: 'Clear Communication',
    detail:
      'Direct, responsive dialogue from initial project review through mobilization so project teams stay informed at every stage.',
  },
  {
    index: '06',
    title: 'Responsible Operational Practices',
    detail:
      'Disciplined attention to load requirements, ground conditions, rigging suitability, and applicable site safety procedures.',
  },
];

export const SAFETY_PRINCIPLES = [
  {
    index: '01',
    title: 'Understanding Load Requirements',
    detail:
      'Verifying load mass, dimensions, center of gravity, and designated lifting points before selecting crane capacity or rigging hardware.',
  },
  {
    index: '02',
    title: 'Considering Site Conditions',
    detail:
      'Reviewing ground bearing suitability, slope, underground services, overhead power lines, and wind exposure across the work zone.',
  },
  {
    index: '03',
    title: 'Selecting Appropriate Lifting Equipment',
    detail:
      'Matching crane class, boom configuration, counterweight setup, and load-spreading mats to the actual radius and elevation envelope.',
  },
  {
    index: '04',
    title: 'Planning Lifting Activities',
    detail:
      'Establishing pick-to-set pathways, exclusion zones, and clear operational sequences prior to mobilization on site.',
  },
  {
    index: '05',
    title: 'Coordinating with Site Teams',
    detail:
      'Aligning operators, riggers, signallers, transport drivers, and site supervisors on roles and communication channels before the hook moves.',
  },
  {
    index: '06',
    title: 'Following Applicable Safety Requirements',
    detail:
      'Conducting lifting operations in accordance with site rules, equipment operating limits, and applicable local regulatory standards.',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  projectContext: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Before mobilization, their coordinator walked through our beam weights, access lane width, and crane pad layout in detail. On lift day, setup was orderly and every structural bay stayed on schedule.',
    author: 'Martin Halvorsen',
    role: 'Senior Project Manager',
    organization: 'Alderbridge Structural Contracting (Authorised Client Reference)',
    projectContext: 'Multi-level commercial steel installation',
  },
  {
    id: 't2',
    quote:
      'Moving heavy production equipment inside a tight turnaround window leaves no margin for miscommunication. Their team aligned cleanly with our plant engineers and positioned the machinery exactly as planned.',
    author: 'Priya Subramanian',
    role: 'Plant Facilities Director',
    organization: 'Northline Precision Fabrication (Authorised Client Reference)',
    projectContext: 'Industrial machinery transfer & positioning',
  },
  {
    id: 't3',
    quote:
      'What stands out is straightforward, practical communication. They ask the right technical questions upfront about ground bearing, trailer arrival, and rigging clearance so there are no surprises at the yard.',
    author: 'David Kowalski',
    role: 'Civil Operations Superintendent',
    organization: 'Crestview Infrastructure Partners (Authorised Client Reference)',
    projectContext: 'Precast drainage & bridge support works',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What types of crane rental services do you offer?',
    answer:
      'We provide crane rental and heavy lifting support across mobile crane operations, crawler crane solutions, tower crane erection support, heavy construction material hoisting, industrial machinery moving, equipment loading and unloading, structural component installation, and infrastructure lifting.',
  },
  {
    question: 'Can you support heavy construction material lifting?',
    answer:
      'Yes. We regularly support construction contractors with lifting precast concrete elements, structural steel bundles, roof trusses, mechanical plant, and oversized building materials across commercial and residential job sites.',
  },
  {
    question: 'Do you provide industrial machinery moving services?',
    answer:
      'Yes. We assist manufacturing plants, workshops, and industrial facilities with lifting and transferring heavy machinery such as presses, generators, CNC centers, transformers, and processing equipment between bays, yards, or transport vehicles.',
  },
  {
    question: 'Can you assist with loading and unloading heavy equipment?',
    answer:
      'Yes. We provide scheduled crane support for loading and unloading heavy machinery, skidded modules, export crates, and oversized industrial freight from flatbed trucks and low-loaders.',
  },
  {
    question: 'Do you support structural component installation?',
    answer:
      'Yes. Our crane rental services support the hoisting, holding, and alignment of structural steel columns, long-span girders, precast beams, stairs, and architectural framing in coordination with erection crews.',
  },
  {
    question: 'Can you help relocate heavy machinery?',
    answer:
      'Yes. We assist with relocating heavy equipment within industrial compounds, commercial properties, or between project sites, coordinating lift-out, staging, and final placement requirements.',
  },
  {
    question: 'What information is needed to request a crane rental quote?',
    answer:
      'Helpful details include the project location, approximate weight and dimensions of the heaviest load, estimated lifting radius and height, site access or ground conditions, expected rental date, and any site photos or drawings you can share.',
  },
  {
    question: 'How can I enquire about equipment availability?',
    answer:
      'You can submit your project details through our Request a Quote form, email our dispatch desk, or call our team directly to discuss crane availability for your target schedule.',
  },
  {
    question: 'Do you support factory and warehouse lifting requirements?',
    answer:
      'Yes. We support material handling at factories, metal fabrication yards, and distribution warehouses for heavy equipment transfers, racking or mezzanine installations, and bulk loading tasks.',
  },
  {
    question: 'Can I discuss a specialised lifting requirement with your team?',
    answer:
      'Yes. If your project involves tight clearances, asymmetrical machinery, multi-stage assembly, or complex civil access, contact our team directly so we can review your drawings and discuss a practical lifting arrangement.',
  },
];

export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  imagePosition: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'preparing-your-site-for-mobile-crane-mobilization',
    title: 'Preparing a Construction Site for Mobile Crane Mobilization',
    category: 'Site Planning',
    date: 'October 2026',
    readTime: '5 min read',
    excerpt:
      'A practical checklist covering ground bearing verification, access corridor widths, overhead obstructions, and delivery truck sequencing before crane arrival.',
    image: IMAGES.structural,
    imagePosition: 'center 40%',
    imageAlt: 'Mobile crane staged on outrigger mats at a commercial construction site',
    sections: [
      {
        heading: 'Why Pre-Mobilization Preparation Determines Lift Efficiency',
        paragraphs:
          [
            'Most delays during scheduled crane hire occur before the first pick ever leaves the ground. Narrow gate entrances, unverified underground utilities, or parked trade vehicles along the setup pad can turn a half-day structural hoist into a costly reschedule.',
            'Reviewing site geometry and ground stability with your crane coordinator several days prior to arrival gives both the contractor and lifting team clarity on exactly where the carrier will position and how trailers will feed the hook.',
          ],
      },
      {
        heading: 'Key Site Factors to Confirm Early',
        paragraphs:
          [
            'Confirm carrier turning radius from the main road into the setup zone, including overhead cables, tree canopies, and temporary scaffolding projections. Equally critical is identifying underground drainage runs, basements, or recently backfilled trenches near outrigger positions.',
            'Where heavy precast or steel deliveries arrive on multi-axle flatbeds, establish a clear staging order so transport trucks pull directly within the planned lifting radius without blocking crane tail-swing clearance.',
          ],
      },
    ],
  },
  {
    slug: 'understanding-load-weight-and-working-radius',
    title: 'Understanding Load Weight, Working Radius, and Crane Capacity',
    category: 'Technical Guide',
    date: 'September 2026',
    readTime: '6 min read',
    excerpt:
      'Why crane selection depends far more on horizontal reach and rigging deductions than nominal crane tonnage alone.',
    image: IMAGES.crawler,
    imagePosition: '45% 35%',
    imageAlt: 'Lattice boom crane lifting a concrete beam across an extended working radius',
    sections: [
      {
        heading: 'Nominal Tonnage vs. Real Working Radius',
        paragraphs:
          [
            'A common point of confusion when requesting crane hire is assuming that a load weighing 10 tonnes only requires a small crane class. In reality, crane capacity decreases sharply as horizontal distance—the working radius—increases from the crane center of rotation to the load placement point.',
            'Additionally, the gross lifted load always includes the hook block, spreader beams, shackles, wire rope slings, and lifting frames alongside the net weight of the equipment or building material.',
          ],
      },
      {
        heading: 'Information That Produces an Accurate Quote',
        paragraphs:
          [
            'Sharing three core measurements—net load weight, horizontal distance from the nearest viable crane pad to the final set point, and maximum obstruction height—allows your lifting partner to determine an appropriate crane class and counterweight setup accurately.',
          ],
      },
    ],
  },
  {
    slug: 'coordinating-industrial-machinery-moves-in-live-facilities',
    title: 'Coordinating Heavy Machinery Moves Inside Active Industrial Facilities',
    category: 'Industrial Operations',
    date: 'August 2026',
    readTime: '4 min read',
    excerpt:
      'How plant managers align mechanical decoupling, spreader-beam rigging, and crane staging to keep factory shutdowns concise and controlled.',
    image: IMAGES.warehouse,
    imagePosition: '60% 45%',
    imageAlt: 'Industrial generator being lifted with a spreader frame in a manufacturing yard',
    sections: [
      {
        heading: 'Alignment Between Maintenance, Transport, and Lifting Teams',
        paragraphs:
          [
            'Industrial machinery relocations bring together plant electricians, millwrights, heavy haulage drivers, and crane crews within narrow shutdown windows. Defining clear handover milestones ensures anchor bolts, fluid lines, and electrical isolations are signed off before rigging begins.',
          ],
      },
      {
        heading: 'Protecting Asymmetrical and Sensitive Equipment',
        paragraphs:
          [
            'Heavy generators, CNC centers, and processing vessels rarely have uniform weight distribution. Reviewing OEM rigging drawings ahead of lift day ensures appropriate spreader frames and sling angles are arranged so lifting forces act cleanly through engineered pickup points.',
          ],
      },
    ],
  },
  {
    slug: 'mobile-vs-crawler-cranes-for-civil-infrastructure',
    title: 'Mobile Cranes vs. Crawler Cranes on Civil Infrastructure Projects',
    category: 'Equipment Selection',
    date: 'July 2026',
    readTime: '5 min read',
    excerpt:
      'Comparing road mobilization speed, ground pressure distribution, and project duration when selecting cranes for bridge and civil works.',
    image: IMAGES.crawler,
    imagePosition: '60% 55%',
    imageAlt: 'Crawler crane tracks stabilized on a civil engineering bridge corridor',
    sections: [
      {
        heading: 'Matching Undercarriage and Boom Geometry to Civil Terrain',
        paragraphs:
          [
            'Hydraulic mobile cranes excel when civil projects require rapid overnight mobilization across paved corridors for short-duration culvert or beam placements. Their road-going carriers arrive, deploy outriggers on mats, execute planned picks, and clear the roadway within tight possession windows.',
            'Lattice crawler cranes become compelling on extended civil corridors where sustained heavy capacity, distributed tracked ground pressure, and long-radius heavy lifting outweigh initial transport and assembly time.',
          ],
      },
    ],
  },
];
