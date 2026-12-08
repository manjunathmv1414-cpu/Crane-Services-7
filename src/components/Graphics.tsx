import React, { useState } from 'react';
import type { ServiceIconKey } from '../data/siteData';

/**
 * Custom crisp industrial line icons tailored to each of the 8 lifting services.
 * Avoids generic UI icons and maintains uniform 1.5px engineering-drafting stroke geometry.
 */
export function ServiceLineIcon({
  type,
  className = 'w-6 h-6',
}: {
  type: ServiceIconKey;
  className?: string;
}) {
  switch (type) {
    case 'materials':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 3v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
          <path d="M13.5 10h5l-1 3.5h-3L13.5 10Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 13.5L7 20M16 13.5l9 6.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="5" y="20" width="22" height="7" stroke="currentColor" strokeWidth="1.5" />
          <path d="M11 20v7M21 20v7" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
        </svg>
      );
    case 'machinery':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 3v5M8 12h16" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 8l-6 4M16 8l6 4" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 12v6M22 12v6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="7" y="18" width="18" height="9" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="13" cy="22.5" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M18.5 21h3.5M18.5 24h3.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'loading':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M13 3v6M8 14h10l-5-5-5 5Z" stroke="currentColor" strokeWidth="1.5" />
          <rect x="7" y="14" width="12" height="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 23h21v-4h4l2 3v4H3v-3Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="9" cy="27" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="23" cy="27" r="2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'structural':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 3v6M16 9l-8 5M16 9l8 5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 14h24v3H4v-3Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 17v11M25 17v11M7 22h18" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 17l9 5 9-5" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
        </svg>
      );
    case 'relocation':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="13" width="10" height="10" stroke="currentColor" strokeWidth="1.5" />
          <rect x="18" y="13" width="10" height="10" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.5 2" />
          <path d="M9 10c0-3 3-5 7-5s7 2 7 5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20.5 8.5L23 10.5l2-2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 26h26" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'infrastructure':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M3 16h26" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 16v11M26 16v11M16 16v11" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 21c3-3 7-3 10 0M16 21c3-3 7-3 10 0" stroke="currentColor" strokeWidth="1.3" />
          <path d="M10 16L16 5l6 11" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'warehouse':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M3 12l13-7 13 7v15H3V12Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 8v6M12 18h8v9h-8v-9Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 14l-3 4M16 14l3 4" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'positioning':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 3v5M16 24v5M3 16h5M24 16h5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="12.5" y="12.5" width="7" height="7" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}

/**
 * Large circular crane slew / rotation telemetry dial inspired by heavy crane slewing rings.
 */
export function CraneRotationDial({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="210"
        cy="210"
        r="196"
        stroke="#BCBD8B"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle
        cx="210"
        cy="210"
        r="164"
        stroke="#717744"
        strokeOpacity="0.4"
        strokeWidth="1"
      />
      <circle
        cx="210"
        cy="210"
        r="118"
        stroke="#BCBD8B"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      {/* Degree tick marks */}
      {Array.from({ length: 36 }).map((_, i) => {
        const angle = (i * 10 * Math.PI) / 180;
        const inner = i % 3 === 0 ? 154 : 159;
        const outer = 164;
        const x1 = 210 + inner * Math.cos(angle);
        const y1 = 210 + inner * Math.sin(angle);
        const x2 = 210 + outer * Math.cos(angle);
        const y2 = 210 + outer * Math.sin(angle);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={i % 9 === 0 ? '#99120B' : '#BCBD8B'}
            strokeOpacity={i % 3 === 0 ? 0.7 : 0.35}
            strokeWidth={i % 9 === 0 ? 2 : 1}
          />
        );
      })}
      {/* Crosshair axis */}
      <line x1="210" y1="14" x2="210" y2="54" stroke="#BCBD8B" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="210" y1="366" x2="210" y2="406" stroke="#BCBD8B" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="14" y1="210" x2="54" y2="210" stroke="#BCBD8B" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="366" y1="210" x2="406" y2="210" stroke="#BCBD8B" strokeOpacity="0.4" strokeWidth="1" />
      {/* Boom slew sector highlight */}
      <path
        d="M210 210 L338 112 A164 164 0 0 1 368 175 Z"
        fill="#717744"
        fillOpacity="0.14"
        stroke="#BCBD8B"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <circle cx="210" cy="210" r="5" stroke="#BCBD8B" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Vertical suspended hoist cable and hook graphic accent for hero and CTA sections.
 */
export function LiftingCableGraphic({
  className = '',
  strokeColor = '#BCBD8B',
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 260"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <line x1="26" y1="0" x2="26" y2="178" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1.2" />
      <line x1="38" y1="0" x2="38" y2="178" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1.2" />
      <rect x="20" y="178" width="24" height="30" rx="2" stroke={strokeColor} strokeWidth="1.5" fill="#021202" />
      <line x1="20" y1="188" x2="44" y2="188" stroke="#99120B" strokeWidth="2.5" />
      <line x1="20" y1="198" x2="44" y2="198" stroke={strokeColor} strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="32" cy="193" r="3" stroke={strokeColor} strokeWidth="1.2" />
      <path
        d="M32 208v12c0 6-6 9-6 15 0 5 4 9 9 9 6 0 10-4 10-10 0-3-1.5-5.5-3.5-7"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Blueprint-style technical crane elevation & working radius diagram (for Safety & Equipment sections).
 */
export function CraneBlueprintDiagram({
  className = '',
  variant = 'dark',
}: {
  className?: string;
  variant?: 'dark' | 'light';
}) {
  const line = variant === 'dark' ? '#BCBD8B' : '#021202';
  const muted = variant === 'dark' ? '#717744' : '#717744';
  const accent = '#99120B';

  return (
    <svg
      viewBox="0 0 640 340"
      fill="none"
      className={className}
      role="img"
      aria-label="Engineering blueprint diagram illustrating crane working radius, boom elevation angle, outrigger spread, and load clearance"
    >
      {/* Ground datum line */}
      <line x1="24" y1="296" x2="616" y2="296" stroke={line} strokeOpacity="0.5" strokeWidth="1.5" />
      {/* Outrigger mats */}
      <rect x="78" y="290" width="38" height="6" fill={muted} fillOpacity="0.5" stroke={line} strokeWidth="1" />
      <rect x="210" y="290" width="38" height="6" fill={muted} fillOpacity="0.5" stroke={line} strokeWidth="1" />
      {/* Carrier body */}
      <rect x="92" y="258" width="142" height="24" stroke={line} strokeWidth="1.5" />
      <rect x="234" y="252" width="32" height="30" stroke={line} strokeWidth="1.5" />
      <circle cx="116" cy="288" r="8" stroke={line} strokeWidth="1.5" />
      <circle cx="144" cy="288" r="8" stroke={line} strokeWidth="1.5" />
      <circle cx="192" cy="288" r="8" stroke={line} strokeWidth="1.5" />
      <circle cx="220" cy="288" r="8" stroke={line} strokeWidth="1.5" />
      {/* Slewing turret & counterweight */}
      <rect x="110" y="232" width="84" height="26" stroke={line} strokeWidth="1.5" />
      <rect x="86" y="236" width="24" height="20" fill={muted} fillOpacity="0.35" stroke={line} strokeWidth="1.5" />
      {/* Main diagonal boom with internal truss lines */}
      <path d="M168 236 L478 44 L490 56 L186 248 Z" stroke={line} strokeWidth="1.6" />
      <path
        d="M204 214 L224 224 L244 188 L266 198 L286 162 L308 172 L328 136 L350 146 L370 110 L392 120 L412 84 L434 94 L454 58"
        stroke={muted}
        strokeWidth="1.1"
        strokeOpacity="0.8"
      />
      {/* Hydraulic luffing cylinder */}
      <line x1="210" y1="242" x2="294" y2="176" stroke={accent} strokeWidth="2.5" />
      {/* Boom angle arc */}
      <path
        d="M270 236 A102 102 0 0 0 252 178"
        stroke={accent}
        strokeWidth="1.3"
        strokeDasharray="4 4"
      />
      {/* Hoist cables & suspended load */}
      <line x1="484" y1="50" x2="484" y2="178" stroke={line} strokeWidth="1.3" />
      <line x1="489" y1="53" x2="489" y2="178" stroke={line} strokeWidth="1.3" />
      <rect x="478" y="178" width="16" height="18" stroke={accent} strokeWidth="1.5" />
      {/* Spreader bar & load */}
      <line x1="486" y1="196" x2="442" y2="220" stroke={line} strokeWidth="1.2" />
      <line x1="486" y1="196" x2="530" y2="220" stroke={line} strokeWidth="1.2" />
      <line x1="436" y1="220" x2="536" y2="220" stroke={accent} strokeWidth="2" />
      <line x1="446" y1="220" x2="446" y2="246" stroke={line} strokeWidth="1.2" />
      <line x1="526" y1="220" x2="526" y2="246" stroke={line} strokeWidth="1.2" />
      <rect
        x="434"
        y="246"
        width="104"
        height="34"
        fill={muted}
        fillOpacity="0.2"
        stroke={line}
        strokeWidth="1.5"
      />
      {/* Working radius dimension line */}
      <line x1="164" y1="316" x2="486" y2="316" stroke={line} strokeOpacity="0.7" strokeWidth="1" />
      <line x1="164" y1="298" x2="164" y2="324" stroke={line} strokeOpacity="0.5" strokeWidth="1" />
      <line x1="486" y1="286" x2="486" y2="324" stroke={line} strokeOpacity="0.5" strokeWidth="1" />
      {/* Elevation dimension line */}
      <line x1="572" y1="48" x2="572" y2="296" stroke={line} strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="564" y1="48" x2="580" y2="48" stroke={line} strokeOpacity="0.7" strokeWidth="1" />
      <line x1="564" y1="296" x2="580" y2="296" stroke={line} strokeOpacity="0.7" strokeWidth="1" />

      {/* Crisp engineering labels */}
      <text x="292" y="332" fill={line} fontSize="10" fontFamily="IBM Plex Mono, monospace" opacity="0.85">
        WORKING RADIUS (R)
      </text>
      <text x="278" y="218" fill={accent} fontSize="10" fontFamily="IBM Plex Mono, monospace">
        BOOM ANGLE
      </text>
      <text x="580" y="176" fill={line} fontSize="10" fontFamily="IBM Plex Mono, monospace" opacity="0.8" transform="rotate(-90 580 176)">
        HOOK HEIGHT (H)
      </text>
      <text x="448" y="267" fill={line} fontSize="10" fontFamily="IBM Plex Mono, monospace">
        VERIFIED LOAD
      </text>
      <text x="78" y="316" fill={muted} fontSize="9" fontFamily="IBM Plex Mono, monospace">
        PAD SPREAD
      </text>
    </svg>
  );
}

/**
 * Equipment silhouette linework for category selectors.
 */
export function EquipmentSilhouette({
  type,
  className = 'w-14 h-9',
}: {
  type: 'mobile' | 'crawler' | 'tower' | 'heavy' | 'industrial' | 'site';
  className?: string;
}) {
  switch (type) {
    case 'mobile':
      return (
        <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
          <path d="M8 30h38v-6H14l-6 6Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M22 24L54 6" stroke="currentColor" strokeWidth="2" />
          <path d="M54 6v12" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" />
          <circle cx="16" cy="33" r="3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="28" cy="33" r="3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="40" cy="33" r="3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'crawler':
      return (
        <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="29" width="28" height="6" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <rect x="14" y="21" width="18" height="8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M26 21L52 4l4 3-24 17" stroke="currentColor" strokeWidth="1.5" />
          <path d="M54 6v15" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'tower':
      return (
        <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
          <path d="M22 36V8h4v28" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 11h48l-6-4H18l-10 4Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M46 11v12" stroke="currentColor" strokeWidth="1.2" />
          <path d="M16 36h16" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'heavy':
      return (
        <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
          <path d="M32 4v6M32 10L16 17M32 10l16 7" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 17h40" stroke="currentColor" strokeWidth="2.2" />
          <path d="M18 17v7M46 17v7" stroke="currentColor" strokeWidth="1.4" />
          <rect x="14" y="24" width="36" height="10" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'industrial':
      return (
        <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
          <path d="M6 34V14l14-6v8l14-6v24H6Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M40 34h18V22H40v12Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M49 10v12M43 16h12" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'site':
      return (
        <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
          <path d="M8 34h48" stroke="currentColor" strokeWidth="1.5" />
          <rect x="12" y="16" width="18" height="18" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 22h18M12 28h18" stroke="currentColor" strokeWidth="1.2" />
          <path d="M38 34V18l16-10" stroke="currentColor" strokeWidth="1.8" />
          <path d="M54 8v10" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
  }
}

/**
 * Isometric technical site & crane coordination diagram for the Project Challenges / About sections.
 */
export function IsometricSiteGraphic({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 280"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Isometric ground grid */}
      <path d="M210 24L390 128L210 232L30 128L210 24Z" stroke="#717744" strokeOpacity="0.4" strokeWidth="1" />
      <path d="M120 76L300 180M300 76L120 180" stroke="#717744" strokeOpacity="0.22" strokeWidth="1" />
      {/* Structural pad */}
      <path d="M230 104L320 156L260 191L170 139L230 104Z" fill="#717744" fillOpacity="0.16" stroke="#BCBD8B" strokeWidth="1.2" />
      {/* Structural columns */}
      <path d="M230 104V52M320 156V104M260 191V139M170 139V87" stroke="#021202" strokeOpacity="0.7" strokeWidth="1.6" />
      <path d="M230 52L320 104L260 139L170 87L230 52Z" stroke="#021202" strokeOpacity="0.75" strokeWidth="1.5" />
      {/* Crane pad */}
      <path d="M112 142L164 172L134 190L82 160L112 142Z" fill="#99120B" fillOpacity="0.14" stroke="#99120B" strokeWidth="1.3" />
      {/* Crane boom reaching into structure */}
      <line x1="124" y1="164" x2="246" y2="54" stroke="#021202" strokeWidth="2.4" />
      <line x1="246" y1="54" x2="246" y2="112" stroke="#99120B" strokeWidth="1.4" strokeDasharray="3 3" />
      {/* Suspended girder */}
      <path d="M224 108L268 134" stroke="#99120B" strokeWidth="3.5" strokeLinecap="square" />
      {/* Sweep arc */}
      <ellipse cx="124" cy="164" rx="110" ry="52" stroke="#717744" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="4 4" />
    </svg>
  );
}

/**
 * Resilient media component adhering to Zero-Broken-Image Policy.
 * Renders a styled industrial blueprint fallback if an image fails to load.
 */
export function IndustrialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  scrim = 'none',
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  scrim?: 'none' | 'bottom' | 'left' | 'dark' | 'subtle';
  children?: React.ReactNode;
}) {
  const [failed, setFailed] = useState(false);

  const scrimClass =
    scrim === 'bottom'
      ? 'bg-gradient-to-t from-[#021202]/85 via-[#021202]/30 to-transparent'
      : scrim === 'left'
        ? 'bg-gradient-to-r from-[#021202]/90 via-[#021202]/45 to-transparent'
        : scrim === 'dark'
          ? 'bg-[#021202]/55'
          : scrim === 'subtle'
            ? 'bg-gradient-to-t from-[#021202]/45 via-transparent to-transparent'
            : '';

  return (
    <div className={`relative overflow-hidden bg-[#021202] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          style={{ objectPosition }}
          className={`w-full h-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full blueprint-grid-dark flex flex-col items-center justify-center p-6 text-center text-[#BCBD8B]">
          <EquipmentSilhouette type="crawler" className="w-16 h-10 mb-3 opacity-80" />
          <p className="text-xs font-mono tracking-wide text-[#EFF1ED]/80 max-w-xs">{alt}</p>
        </div>
      )}
      {scrim !== 'none' && (
        <div className={`pointer-events-none absolute inset-0 ${scrimClass}`} />
      )}
      {children}
    </div>
  );
}
