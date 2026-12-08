import React, { useState, useEffect } from 'react';
import { Phone, Mail, Upload, CheckCircle2, AlertCircle, FileText, X, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES, EQUIPMENT_CATEGORIES } from '../data/siteData';
import { CraneBlueprintDiagram } from '../components/Graphics';

interface QuoteFormData {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  projectLocation: string;
  requiredService: string;
  equipmentRequirement: string;
  projectDescription: string;
  expectedDate: string;
  additionalRequirements: string;
}

interface QuotePageProps {
  initialService?: string;
  onNavigate: (path: string) => void;
}

export function QuotePage({ initialService = '', onNavigate }: QuotePageProps) {
  const [form, setForm] = useState<QuoteFormData>({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    projectLocation: '',
    requiredService: initialService,
    equipmentRequirement: '',
    projectDescription: '',
    expectedDate: '',
    additionalRequirements: '',
  });

  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormData, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialService) {
      setForm((prev) => ({ ...prev, requiredService: initialService }));
    }
  }, [initialService]);

  const validate = (): boolean => {
    const next: Partial<Record<keyof QuoteFormData, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.companyName.trim()) next.companyName = 'Please enter your company or project organization.';
    const phoneDigits = form.phone.replace(/[^\d+]/g, '');
    if (phoneDigits.length < 7) next.phone = 'Please provide a valid contact phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please provide a valid work email address.';
    }
    if (!form.projectLocation.trim()) next.projectLocation = 'Please enter the site city or project location.';
    if (!form.requiredService) next.requiredService = 'Please select the primary lifting service required.';
    if (!form.projectDescription.trim() || form.projectDescription.trim().length < 15) {
      next.projectDescription = 'Please share brief details on load weight, lifting scope, or site access.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refNumber = `KCL-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(refNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files) : [];
    if (selected.length === 0) return;
    setFiles((prev) => [...prev, ...selected].slice(0, 5));
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const updateField = (key: keyof QuoteFormData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <div className="pt-16 lg:pt-[72px] bg-[#EFF1ED] min-h-screen">
      {/* Dark Forest Header Band */}
      <section className="bg-[#021202] text-[#EFF1ED] blueprint-grid-dark border-b border-[#717744]/30">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-mono text-[#BCBD8B] mb-4">
                Project Enquiry &amp; Crane Scheduling
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-[#EFF1ED]">
                Request a Crane Rental Quote.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#EFF1ED]/75 max-w-2xl leading-relaxed">
                Share your load profile, site location, and target lifting window. Our project coordinators review every enquiry carefully to align crane capability with your operational conditions.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-xs font-mono text-[#BCBD8B]/80 mb-2">Direct Dispatch Desk</p>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 text-2xl font-display font-semibold text-[#EFF1ED] hover:text-[#BCBD8B] transition-colors tabular-nums"
              >
                <Phone className="w-5 h-5 text-[#99120B]" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <p className="mt-2 text-xs text-[#EFF1ED]/60">{COMPANY_INFO.hours}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Form & Technical Guidance Split */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Form or Confirmation */}
          <div className="lg:col-span-8">
            {submittedRef ? (
              <div className="bg-white border border-[#021202]/15 p-8 sm:p-12">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-8 h-8 text-[#717744] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono text-[#717744] tabular-nums">
                      Enquiry Reference: {submittedRef}
                    </p>
                    <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#021202]">
                      Your project enquiry has been logged.
                    </h2>
                    <p className="mt-4 text-[#021202]/75 leading-relaxed max-w-xl">
                      Thank you, {form.fullName}. Our lifting coordination team has received your project brief for{' '}
                      <span className="font-semibold text-[#021202]">{form.projectLocation}</span> and will review load and site details before reaching out to{' '}
                      <span className="font-semibold text-[#021202]">{form.email}</span> or{' '}
                      <span className="font-semibold text-[#021202] tabular-nums">{form.phone}</span>.
                    </p>

                    <div className="mt-8 p-5 bg-[#EFF1ED] border border-[#021202]/10 space-y-2 text-sm">
                      <div className="flex justify-between gap-4">
                        <span className="text-[#021202]/60">Company</span>
                        <span className="font-medium text-[#021202] text-right">{form.companyName}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#021202]/60">Lifting Service</span>
                        <span className="font-medium text-[#021202] text-right">{form.requiredService}</span>
                      </div>
                      {form.expectedDate && (
                        <div className="flex justify-between gap-4">
                          <span className="text-[#021202]/60">Expected Rental Date</span>
                          <span className="font-medium text-[#021202] tabular-nums">{form.expectedDate}</span>
                        </div>
                      )}
                      {files.length > 0 && (
                        <div className="flex justify-between gap-4">
                          <span className="text-[#021202]/60">Attached Files</span>
                          <span className="font-medium text-[#021202] tabular-nums">
                            {files.length} file{files.length > 1 ? 's' : ''} attached
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedRef(null);
                          setForm({
                            fullName: '',
                            companyName: '',
                            phone: '',
                            email: '',
                            projectLocation: '',
                            requiredService: '',
                            equipmentRequirement: '',
                            projectDescription: '',
                            expectedDate: '',
                            additionalRequirements: '',
                          });
                          setFiles([]);
                        }}
                        className="px-6 py-3 bg-[#021202] text-[#EFF1ED] text-sm font-semibold hover:bg-[#717744] transition-colors"
                      >
                        Submit Another Enquiry
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('/')}
                        className="px-6 py-3 border border-[#021202]/25 text-[#021202] text-sm font-semibold hover:border-[#021202] transition-colors"
                      >
                        Return to Homepage
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-[#021202]/12 p-6 sm:p-10 space-y-8"
              >
                <div className="border-b border-[#021202]/10 pb-5">
                  <h2 className="text-xl font-bold text-[#021202]">Project &amp; Lifting Brief</h2>
                  <p className="mt-1 text-sm text-[#021202]/65">
                    Fields marked with <span className="text-[#99120B] font-semibold">*</span> help our team evaluate crane suitability promptly.
                  </p>
                </div>

                {/* Contact Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-semibold text-[#021202] mb-2">
                      Full Name <span className="text-[#99120B]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="e.g. Jordan Mercer"
                      aria-invalid={!!errors.fullName}
                      className={`w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border text-[#021202] placeholder:text-[#021202]/40 focus:bg-white transition-colors ${
                        errors.fullName ? 'border-[#99120B]' : 'border-[#021202]/20 focus:border-[#021202]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#99120B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="companyName" className="block text-sm font-semibold text-[#021202] mb-2">
                      Company Name <span className="text-[#99120B]">*</span>
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => updateField('companyName', e.target.value)}
                      placeholder="e.g. Ridgeway Civil Contractors"
                      aria-invalid={!!errors.companyName}
                      className={`w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border text-[#021202] placeholder:text-[#021202]/40 focus:bg-white transition-colors ${
                        errors.companyName ? 'border-[#99120B]' : 'border-[#021202]/20 focus:border-[#021202]'
                      }`}
                    />
                    {errors.companyName && (
                      <p className="mt-1.5 text-xs text-[#99120B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.companyName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-[#021202] mb-2">
                      Phone Number <span className="text-[#99120B]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+1 (555) 234-5678"
                      aria-invalid={!!errors.phone}
                      className={`w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border text-[#021202] placeholder:text-[#021202]/40 focus:bg-white transition-colors tabular-nums ${
                        errors.phone ? 'border-[#99120B]' : 'border-[#021202]/20 focus:border-[#021202]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#99120B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-[#021202] mb-2">
                      Email Address <span className="text-[#99120B]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="name@company.com"
                      aria-invalid={!!errors.email}
                      className={`w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border text-[#021202] placeholder:text-[#021202]/40 focus:bg-white transition-colors ${
                        errors.email ? 'border-[#99120B]' : 'border-[#021202]/20 focus:border-[#021202]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#99120B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Scope Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[#021202]/10">
                  <div>
                    <label htmlFor="projectLocation" className="block text-sm font-semibold text-[#021202] mb-2">
                      Project Location <span className="text-[#99120B]">*</span>
                    </label>
                    <input
                      id="projectLocation"
                      type="text"
                      value={form.projectLocation}
                      onChange={(e) => updateField('projectLocation', e.target.value)}
                      placeholder="Site address, industrial park, or city"
                      aria-invalid={!!errors.projectLocation}
                      className={`w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border text-[#021202] placeholder:text-[#021202]/40 focus:bg-white transition-colors ${
                        errors.projectLocation ? 'border-[#99120B]' : 'border-[#021202]/20 focus:border-[#021202]'
                      }`}
                    />
                    {errors.projectLocation && (
                      <p className="mt-1.5 text-xs text-[#99120B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.projectLocation}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="expectedDate" className="block text-sm font-semibold text-[#021202] mb-2">
                      Expected Rental Date
                    </label>
                    <input
                      id="expectedDate"
                      type="date"
                      value={form.expectedDate}
                      onChange={(e) => updateField('expectedDate', e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border border-[#021202]/20 text-[#021202] focus:bg-white focus:border-[#021202] transition-colors tabular-nums"
                    />
                  </div>

                  <div>
                    <label htmlFor="requiredService" className="block text-sm font-semibold text-[#021202] mb-2">
                      Required Lifting Service <span className="text-[#99120B]">*</span>
                    </label>
                    <select
                      id="requiredService"
                      value={form.requiredService}
                      onChange={(e) => updateField('requiredService', e.target.value)}
                      aria-invalid={!!errors.requiredService}
                      className={`w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border text-[#021202] focus:bg-white transition-colors ${
                        errors.requiredService ? 'border-[#99120B]' : 'border-[#021202]/20 focus:border-[#021202]'
                      }`}
                    >
                      <option value="">Select primary service...</option>
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.pageTitle}>
                          {s.pageTitle}
                        </option>
                      ))}
                      <option value="Specialised / Custom Lifting Requirement">
                        Specialised / Custom Lifting Requirement
                      </option>
                    </select>
                    {errors.requiredService && (
                      <p className="mt-1.5 text-xs text-[#99120B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.requiredService}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="equipmentRequirement" className="block text-sm font-semibold text-[#021202] mb-2">
                      Crane or Equipment Requirement
                    </label>
                    <select
                      id="equipmentRequirement"
                      value={form.equipmentRequirement}
                      onChange={(e) => updateField('equipmentRequirement', e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border border-[#021202]/20 text-[#021202] focus:bg-white focus:border-[#021202] transition-colors"
                    >
                      <option value="">Not sure — please recommend based on brief</option>
                      {EQUIPMENT_CATEGORIES.map((eq) => (
                        <option key={eq.id} value={eq.name}>
                          {eq.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Project Description */}
                <div>
                  <label htmlFor="projectDescription" className="block text-sm font-semibold text-[#021202] mb-2">
                    Project Description <span className="text-[#99120B]">*</span>
                  </label>
                  <textarea
                    id="projectDescription"
                    rows={4}
                    value={form.projectDescription}
                    onChange={(e) => updateField('projectDescription', e.target.value)}
                    placeholder="Describe load weight, dimensions, approximate reach/radius, hook height, and site access conditions..."
                    aria-invalid={!!errors.projectDescription}
                    className={`w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border text-[#021202] placeholder:text-[#021202]/40 focus:bg-white transition-colors ${
                      errors.projectDescription ? 'border-[#99120B]' : 'border-[#021202]/20 focus:border-[#021202]'
                    }`}
                  />
                  {errors.projectDescription && (
                    <p className="mt-1.5 text-xs text-[#99120B] flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.projectDescription}</span>
                    </p>
                  )}
                </div>

                {/* Additional Requirements */}
                <div>
                  <label htmlFor="additionalRequirements" className="block text-sm font-semibold text-[#021202] mb-2">
                    Additional Requirements
                  </label>
                  <textarea
                    id="additionalRequirements"
                    rows={3}
                    value={form.additionalRequirements}
                    onChange={(e) => updateField('additionalRequirements', e.target.value)}
                    placeholder="Site inductions, night/weekend access windows, spreader beams, or multi-day duration notes (optional)..."
                    className="w-full px-4 py-3 text-sm bg-[#EFF1ED]/60 border border-[#021202]/20 text-[#021202] placeholder:text-[#021202]/40 focus:bg-white focus:border-[#021202] transition-colors"
                  />
                </div>

                {/* Optional File Upload */}
                <div>
                  <span className="block text-sm font-semibold text-[#021202] mb-2">
                    Optional File Upload — Site Photos or Project Drawings
                  </span>
                  <label
                    htmlFor="siteFiles"
                    className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 border border-dashed border-[#717744] bg-[#EFF1ED]/55 hover:bg-[#EFF1ED] cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <Upload className="w-5 h-5 text-[#717744] shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-[#021202]">
                          Attach site photos, load specs, or PDF drawings
                        </p>
                        <p className="text-xs text-[#021202]/60">
                          Up to 5 files (PDF, JPG, PNG, DWG)
                        </p>
                      </div>
                    </div>
                    <span className="px-4 py-2 text-xs font-semibold text-[#021202] border border-[#021202]/25 bg-white whitespace-nowrap">
                      Select Files
                    </span>
                    <input
                      id="siteFiles"
                      type="file"
                      multiple
                      accept=".pdf,.png,.jpg,.jpeg,.webp,.dwg"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>

                  {files.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {files.map((file, idx) => (
                        <li
                          key={`${file.name}-${idx}`}
                          className="flex items-center justify-between gap-3 px-3.5 py-2 bg-[#EFF1ED] border border-[#021202]/10 text-xs"
                        >
                          <span className="flex items-center gap-2 truncate text-[#021202]">
                            <FileText className="w-3.5 h-3.5 text-[#717744] shrink-0" />
                            <span className="truncate">{file.name}</span>
                            <span className="text-[#021202]/50 tabular-nums shrink-0">
                              ({Math.max(1, Math.round(file.size / 1024))} KB)
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(idx)}
                            aria-label={`Remove ${file.name}`}
                            className="p-1 text-[#021202]/60 hover:text-[#99120B]"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Submit & Privacy */}
                <div className="pt-4 border-t border-[#021202]/10 space-y-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#99120B] text-[#EFF1ED] text-sm font-bold tracking-wide hover:bg-[#7f0e08] transition-colors"
                  >
                    <span>SEND YOUR PROJECT ENQUIRY</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-[#021202]/60 leading-relaxed">
                    Privacy notice: Project details and uploaded drawings are used strictly to evaluate lifting suitability and respond to your crane rental enquiry in accordance with our{' '}
                    <a
                      href="/privacy"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/privacy');
                      }}
                      className="underline text-[#021202] hover:text-[#99120B]"
                    >
                      Privacy Policy
                    </a>
                    .
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right: Engineering Guidance & Direct Contact */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-[#021202] text-[#EFF1ED] p-7 border border-[#717744]/30">
              <p className="text-xs font-mono text-[#BCBD8B] mb-3">Helpful Details for Quoting</p>
              <h3 className="text-lg font-semibold text-[#EFF1ED] mb-4">
                What helps us size the right crane quickly
              </h3>
              <ul className="space-y-3.5 text-sm text-[#EFF1ED]/80">
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-[#BCBD8B] mt-0.5 tabular-nums">01.</span>
                  <span>Gross weight of the heaviest single component or machine</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-[#BCBD8B] mt-0.5 tabular-nums">02.</span>
                  <span>Approximate horizontal distance from crane pad to set point</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-[#BCBD8B] mt-0.5 tabular-nums">03.</span>
                  <span>Target elevation, parapet height, or overhead obstructions</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-[#BCBD8B] mt-0.5 tabular-nums">04.</span>
                  <span>Ground surface type and trailer access constraints</span>
                </li>
              </ul>

              <div className="mt-7 pt-6 border-t border-[#717744]/30">
                <CraneBlueprintDiagram variant="dark" className="w-full h-auto" />
              </div>
            </div>

            <div className="bg-[#BCBD8B]/25 border border-[#717744]/30 p-7 space-y-4">
              <p className="text-xs font-mono text-[#717744]">Prefer to Speak Directly?</p>
              <h3 className="text-lg font-bold text-[#021202]">
                Discuss a time-sensitive or complex lift with dispatch.
              </h3>
              <p className="text-sm text-[#021202]/75 leading-relaxed">
                For urgent plant turnarounds, multi-day structural schedules, or specialized rigging questions, call our coordination line directly.
              </p>
              <div className="pt-2 space-y-2.5">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#021202] text-[#EFF1ED] text-sm font-semibold hover:bg-[#717744] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#BCBD8B]" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 border border-[#021202]/25 text-[#021202] text-sm font-medium hover:border-[#021202] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#717744]" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
