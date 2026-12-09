import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { BUSINESS_SECTORS, SectorId } from '../data/divisions';

interface ConsultationSectionProps {
  selectedSectorId: SectorId | 'multi-sector';
}

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  division: string;
  brief: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  brief?: string;
}

export const ConsultationSection: React.FC<ConsultationSectionProps> = ({
  selectedSectorId,
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    division: selectedSectorId,
    brief: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setForm((prev) => ({ ...prev, division: selectedSectorId }));
  }, [selectedSectorId]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid corporate or personal email address.';
    }
    const phoneDigits = form.phone.replace(/[^\d+]/g, '');
    if (phoneDigits.length < 7) {
      nextErrors.phone = 'Please provide a valid contact telephone number.';
    }
    if (!form.brief.trim() || form.brief.trim().length < 10) {
      nextErrors.brief = 'Please summarize your project scope or investment inquiry.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const referenceCode = `ICN-${String(Date.now()).slice(-6)}`;
    setSubmittedRef(referenceCode);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrors({});
    setForm({
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      division: selectedSectorId,
      brief: '',
    });
  };

  return (
    <section
      id="consultation"
      className="bg-[#0B111A] text-[#F4F5F7] py-20 lg:py-24 border-b border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 5 Columns: Structured Corporate Contact Desks */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] text-[#C9A45C] uppercase mb-3">
              Corporate Advisory &amp; Inquiries
            </p>
            <h2
              className="font-display text-3xl lg:text-5xl font-semibold text-white tracking-tight mb-5"
              style={{ textWrap: 'balance' }}
            >
              Initiate a Division Consultation
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed mb-10">
              Connect directly with our division directors for architectural development mandates,
              bespoke interior commissions, institutional banking desks, or Iconic Super Shop
              shareholder inquiries.
            </p>

            {/* Structured Division Desk Directory */}
            <div className="border-t border-white/10 divide-y divide-white/10">
              <div className="py-4 flex items-center justify-between gap-4 text-xs">
                <span className="text-slate-400">Corporate Headquarters</span>
                <span className="text-white font-medium text-right">
                  Gulshan Avenue, Dhaka 1212
                </span>
              </div>
              <div className="py-4 flex items-center justify-between gap-4 text-xs">
                <span className="text-slate-400">Advisory Desk Hours</span>
                <span className="text-white font-mono tabular-nums">
                  Sun – Thu · 09:00 – 18:30
                </span>
              </div>
              <div className="py-4 flex items-center justify-between gap-4 text-xs">
                <span className="text-slate-400">Direct Executive Line</span>
                <span className="text-white font-mono tabular-nums">
                  +880 2 5504 8920
                </span>
              </div>
              <div className="py-4 flex items-center justify-between gap-4 text-xs">
                <span className="text-slate-400">Corporate Registry</span>
                <span className="text-[#C9A45C]">advisory@iconicgroup.com.bd</span>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Validated Inquiry Form */}
          <div className="lg:col-span-7 bg-[#101824] border border-white/10 p-6 lg:p-10">
            {submittedRef ? (
              <div className="py-10 text-left space-y-5">
                <div className="inline-flex items-center gap-2.5 text-[#C9A45C]">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="text-xs font-mono tracking-wider uppercase">
                    Inquiry Registered · {submittedRef}
                  </span>
                </div>
                <h3 className="font-display text-3xl font-semibold text-white">
                  Thank you, {form.fullName}.
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed max-w-lg">
                  Your consultation brief for{' '}
                  <strong className="text-white font-medium">
                    {BUSINESS_SECTORS.find((s) => s.id === form.division)?.name ||
                      'Multi-Sector Partnership'}
                  </strong>{' '}
                  has been routed to the division director. Our executive desk will respond to{' '}
                  <span className="text-white">{form.email}</span> within one business day.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 text-xs font-semibold text-[#0B111A] bg-[#C9A45C] hover:bg-[#D8B672] transition-colors rounded-sm cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-medium text-slate-300 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Tariq Rahman"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0B111A] border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#C9A45C] transition-colors"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="organization"
                      className="block text-xs font-medium text-slate-300 mb-2"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="organization"
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0B111A] border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#C9A45C] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-slate-300 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0B111A] border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#C9A45C] transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-medium text-slate-300 mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+880 1XXX-XXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0B111A] border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#C9A45C] transition-colors tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="division"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Target Operating Division
                  </label>
                  <select
                    id="division"
                    value={form.division}
                    onChange={(e) => setForm({ ...form, division: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0B111A] border border-white/15 text-white focus:outline-none focus:border-[#C9A45C] transition-colors"
                  >
                    {BUSINESS_SECTORS.map((sector) => (
                      <option key={sector.id} value={sector.id}>
                        {sector.index}. {sector.name} — {sector.divisionTitle}
                      </option>
                    ))}
                    <option value="multi-sector">
                      Multi-Sector Corporate Partnership
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="brief"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Project Scope or Investment Brief *
                  </label>
                  <textarea
                    id="brief"
                    rows={4}
                    value={form.brief}
                    onChange={(e) => setForm({ ...form, brief: e.target.value })}
                    placeholder="Outline your architectural requirements, bespoke furniture order, banking mandate, or Super Shop share inquiry..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0B111A] border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#C9A45C] transition-colors resize-y"
                  />
                  {errors.brief && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.brief}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs text-slate-400">
                    All inquiries are handled confidentially by division leadership.
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B111A] bg-[#C9A45C] hover:bg-[#D8B672] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Submit Consultation Request</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
