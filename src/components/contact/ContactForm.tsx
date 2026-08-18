"use client";

import { useState, useRef, useId, type FormEvent } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-init";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { PROPERTY_TYPES, CTA } from "@/lib/constants";
import { CONVERSIONS, trackEvent } from "@/lib/analytics";

interface FormData {
  name: string;
  email: string;
  phone: string;
  propertyType: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  propertyType: "",
  message: "",
};

const inputClasses =
  "w-full rounded-xl border border-mercury/40 bg-white px-4 py-3 font-body text-sm text-oxford placeholder:text-oxford/30 outline-none transition-colors duration-300 focus:border-oxford focus:ring-1 focus:ring-oxford";

export function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  // Stable ids so every <label> can point at its input with htmlFor — the
  // Phase 6 accessibility pass requires labelled inputs, and placeholder text
  // is not a label.
  const uid = useId();
  const fieldId = (name: string) => `${uid}-${name}`;
  const errorId = (name: string) => `${uid}-${name}-error`;

  useGSAP(
    () => {
      if (!formRef.current) return;

      const fields = formRef.current.querySelectorAll<HTMLElement>("[data-field]");
      gsap.from(fields, {
        y: 25,
        opacity: 0,
        filter: "blur(4px)",
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: formRef }
  );

  useGSAP(
    () => {
      if (!submitted || !successRef.current) return;

      gsap.from(successRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.7)",
      });
    },
    { dependencies: [submitted] }
  );

  function validate(): boolean {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) {
      // Move focus to the first field with an error so keyboard and screen
      // reader users aren't left guessing why nothing happened.
      formRef.current
        ?.querySelector<HTMLElement>("[aria-invalid='true']")
        ?.focus();
      return;
    }

    // TODO — THE FORM DOES NOT SEND ANYWHERE YET.
    //
    // This only flips local state, so the "we've received your inquiry"
    // confirmation below is currently untrue: no email, no CRM, no webhook.
    // Wire a real handler (Vercel serverless route, Formspree, or the JPAR CRM)
    // before launch, and only fire the conversion on a successful response.
    trackEvent(CONVERSIONS.contactFormSubmit, {
      property_type: form.propertyType || "unspecified",
    });
    setSubmitted(true);
  }

  function update(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  if (submitted) {
    return (
      <div
        ref={successRef}
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-mercury/30 bg-bone/50 p-10 text-center"
      >
        <h3 className="font-cormorant text-2xl text-oxford">Thank You</h3>
        <p className="mt-4 font-body text-oxford/60">
          We&apos;ve received your inquiry and will be in touch within one
          business day.
        </p>
        <Button
          variant="secondary"
          className="mt-6 text-xs"
          onClick={() => {
            setForm(initialForm);
            setSubmitted(false);
          }}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
      <div data-field>
        <label htmlFor={fieldId("name")} className="mb-1.5 block font-body text-sm font-bold text-oxford">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id={fieldId("name")}
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? errorId("name") : undefined}
          placeholder="Your name"
          className={cn(inputClasses, errors.name && "border-red-400")}
        />
        {errors.name && (
          <p id={errorId("name")} role="alert" className="mt-1 font-body text-xs text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div data-field>
        <label htmlFor={fieldId("email")} className="mb-1.5 block font-body text-sm font-bold text-oxford">
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id={fieldId("email")}
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? errorId("email") : undefined}
          placeholder="you@company.com"
          className={cn(inputClasses, errors.email && "border-red-400")}
        />
        {errors.email && (
          <p id={errorId("email")} role="alert" className="mt-1 font-body text-xs text-red-600">
            {errors.email}
          </p>
        )}
      </div>

      <div data-field>
        <label htmlFor={fieldId("phone")} className="mb-1.5 block font-body text-sm font-bold text-oxford">
          Phone Number
        </label>
        <input
          type="tel"
          id={fieldId("phone")}
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? errorId("phone") : undefined}
          placeholder="(555) 000-0000"
          className={inputClasses}
        />
      </div>

      <div data-field>
        <label htmlFor={fieldId("propertyType")} className="mb-1.5 block font-body text-sm font-bold text-oxford">
          Property Interest
        </label>
        <select
          id={fieldId("propertyType")}
          value={form.propertyType}
          onChange={(e) => update("propertyType", e.target.value)}
          className={cn(inputClasses, !form.propertyType && "text-oxford/30")}
        >
          <option value="">Select a category</option>
          {PROPERTY_TYPES.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div data-field>
        <label htmlFor={fieldId("message")} className="mb-1.5 block font-body text-sm font-bold text-oxford">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id={fieldId("message")}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? errorId("message") : undefined}
          placeholder="Tell us about your real estate goals..."
          rows={5}
          className={cn(inputClasses, "resize-none", errors.message && "border-red-400")}
        />
        {errors.message && (
          <p id={errorId("message")} role="alert" className="mt-1 font-body text-xs text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <div data-field>
        <Button variant="primary" type="submit" className="w-full sm:w-auto">
          {CTA.contact}
        </Button>
        {/*
          Task 2.5: permanent microcopy, not a tooltip. Hover doesn't exist on
          mobile, so this static line is what carries the "complimentary, no
          obligation" message on the device most visitors are using.
        */}
        <p className="mt-3 font-body text-sm text-oxford/70">
          {CTA.contactMicrocopy}
        </p>
      </div>
    </form>
  );
}
