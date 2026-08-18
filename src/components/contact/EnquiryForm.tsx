"use client";

import { useState, type FormEvent } from "react";
import Button from "../ui/Button";
import { TextField, TextAreaField, SelectField } from "../ui/FormField";

type FormState = {
  fullName: string;
  workEmail: string;
  phone: string;
  currentRole: string;
  programme: string;
  requestSyllabus: boolean;
  requestCall: boolean;
  message: string;
};

const initialState: FormState = {
  fullName: "",
  workEmail: "",
  phone: "",
  currentRole: "",
  programme: "",
  requestSyllabus: true,
  requestCall: false,
  message: "",
};

const programmeOptions = [
  "Professional Certificate in Financial Markets (12 Weeks • Flagship)",
  "Applied Derivatives & Volatility Masterclass (8 Weeks • Advanced Options)",
  "Quantitative Trading & Systematic Strategies (10 Weeks • Quant Alpha)",
  "General Advisory / Unsure which track fits best",
];

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function EnquiryForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};

    if (!values.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!values.workEmail.trim()) {
      next.workEmail = "Please enter your work or personal email.";
    } else if (!isValidEmail(values.workEmail)) {
      next.workEmail = "Please enter a valid email address.";
    }
    if (!values.currentRole.trim()) next.currentRole = "Please enter your current role / background.";
    if (!values.programme.trim()) next.programme = "Please select a programme of interest.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div className="card-hover-effect flex min-h-[460px] flex-col items-start justify-center gap-6 rounded-xl border border-teal/30 bg-cream p-10 md:p-14 shadow-lg animate-in fade-in">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark">
          <span className="h-2 w-2 rounded-full bg-teal" />
          Enquiry Successfully Logged
        </div>
        <h2 className="font-display text-[28px] font-medium text-navy md:text-[34px]">
          Thank you, {values.fullName.split(" ")[0]}.
        </h2>
        <p className="max-w-[46ch] text-[15.5px] leading-[1.8] text-slate">
          Your enquiry for <span className="font-semibold text-navy">{values.programme}</span> has been received. Our admissions team will email you the full syllabus package and next cohort onboarding details within 2 business hours.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Button href="/" variant="primary">
            Return to Homepage
          </Button>
          <Button href="/#programmes" variant="secondary" arrow={false}>
            Explore Other Tracks
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card-hover-effect flex flex-col gap-6 rounded-xl border border-navy/12 bg-cream p-8 md:p-10 shadow-sm"
    >
      <div className="border-b border-navy/10 pb-4">
        <span className="font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold">
          Confidential Application & Information Request
        </span>
        <h2 className="font-display text-[22px] font-medium text-navy mt-1">
          Request Programme Syllabus & Admissions Brief
        </h2>
      </div>

      <TextField
        label="Full Name"
        htmlFor="fullName"
        required
        placeholder="e.g. Jordan Malhotra"
        value={values.fullName}
        onChange={(e) => update("fullName", e.target.value)}
        error={errors.fullName}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <TextField
          label="Email Address"
          htmlFor="workEmail"
          type="email"
          required
          placeholder="you@company.com"
          value={values.workEmail}
          onChange={(e) => update("workEmail", e.target.value)}
          error={errors.workEmail}
        />
        <TextField
          label="Phone / WhatsApp (Optional)"
          htmlFor="phone"
          type="tel"
          placeholder="+1 (555) 019-2834"
          value={values.phone}
          onChange={(e) => update("phone", e.target.value)}
        />
      </div>

      <TextField
        label="Current Role / Experience Background"
        htmlFor="currentRole"
        required
        placeholder="e.g. Senior Analyst, Software Engineer, or Student"
        value={values.currentRole}
        onChange={(e) => update("currentRole", e.target.value)}
        error={errors.currentRole}
      />

      <SelectField
        label="Programme of Interest"
        htmlFor="programme"
        required
        placeholder="Select a programme track"
        options={programmeOptions}
        value={values.programme}
        onChange={(e) => update("programme", e.target.value)}
        error={errors.programme}
      />

      {/* Checkbox Options */}
      <div className="flex flex-col gap-2.5 pt-1">
        <label className="flex items-center gap-3 cursor-pointer text-[13.5px] text-navy">
          <input
            type="checkbox"
            checked={values.requestSyllabus}
            onChange={(e) => update("requestSyllabus", e.target.checked)}
            className="h-4 w-4 rounded border-navy/30 text-teal accent-teal focus:ring-teal"
          />
          <span>Send comprehensive curriculum syllabus PDF to my email</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer text-[13.5px] text-navy">
          <input
            type="checkbox"
            checked={values.requestCall}
            onChange={(e) => update("requestCall", e.target.checked)}
            className="h-4 w-4 rounded border-navy/30 text-teal accent-teal focus:ring-teal"
          />
          <span>Request a 20-minute 1-on-1 advisor consultation call</span>
        </label>
      </div>

      <TextAreaField
        label="Questions or Specific Goals (Optional)"
        htmlFor="message"
        rows={3}
        placeholder="Tell us what you are aiming to achieve or any questions on prerequisites."
        value={values.message}
        onChange={(e) => update("message", e.target.value)}
      />

      <div className="pt-2">
        <Button type="submit" className="w-full justify-center py-4 text-[14px]">
          Submit Information Request
        </Button>
        <p className="mt-3 text-center text-[11.5px] text-slate">
          Your information is kept strictly confidential and never shared.
        </p>
      </div>
    </form>
  );
}
