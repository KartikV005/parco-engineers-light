"use client";

import { useRef, useState, type FormEvent } from "react";

import { ChevronDownIcon } from "@/components/ui/icons";
import { CONTACT_SERVICE_TYPES } from "@/lib/content";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FieldErrors {
  fullname?: string;
  email?: string;
  acceptTerms?: string;
  form?: string;
}

const SUCCESS_MESSAGE =
  "Thank you! Your enquiry has been received. Our sales team will respond shortly.";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const fullnameRef = useRef<HTMLInputElement>(null);
  const companyRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const serviceTypeRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const acceptTermsRef = useRef<HTMLInputElement>(null);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const clearError = (field: keyof FieldErrors) =>
    setErrors((current) => ({ ...current, [field]: undefined }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setSuccessMessage("");

    const nextErrors: FieldErrors = {};
    let firstInvalid: HTMLElement | null = null;

    const fullname = fullnameRef.current?.value.trim() ?? "";
    if (!fullname) {
      nextErrors.fullname = "This field is required.";
      firstInvalid = firstInvalid ?? fullnameRef.current;
    }

    const email = emailRef.current?.value.trim() ?? "";
    if (!email) {
      nextErrors.email = "This field is required.";
      firstInvalid = firstInvalid ?? emailRef.current;
    } else if (!EMAIL_PATTERN.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
      firstInvalid = firstInvalid ?? emailRef.current;
    }

    if (!acceptTermsRef.current?.checked) {
      nextErrors.acceptTerms = "This field is required.";
      firstInvalid = firstInvalid ?? acceptTermsRef.current;
    }

    setErrors(nextErrors);

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullname,
          company: companyRef.current?.value.trim() ?? "",
          email,
          phone: phoneRef.current?.value.trim() ?? "",
          serviceType: serviceTypeRef.current?.value ?? CONTACT_SERVICE_TYPES[0],
          message: messageRef.current?.value.trim() ?? "",
          acceptTerms: true,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? { form: "Unable to submit enquiry. Please try again." });
        return;
      }

      setSuccessMessage(data.message ?? SUCCESS_MESSAGE);
      formRef.current?.reset();
    } catch {
      setErrors({ form: "Network error while submitting. Please email info@parcoengineers.com." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="contact-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className="form-row-2">
        <div className="form-group">
          <label htmlFor="fullname">
            Full Name <span className="req" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="fullname"
            name="fullname"
            autoComplete="name"
            placeholder="e.g. Rajesh Sharma"
            ref={fullnameRef}
            className={errors.fullname ? "is-invalid" : undefined}
            aria-invalid={Boolean(errors.fullname)}
            aria-describedby={errors.fullname ? "fullname-error" : undefined}
            onInput={() => clearError("fullname")}
            required
          />
          <span className="form-error" id="fullname-error" aria-live="polite">
            {errors.fullname}
          </span>
        </div>
        <div className="form-group">
          <label htmlFor="company">Company</label>
          <input
            type="text"
            id="company"
            name="company"
            autoComplete="organization"
            ref={companyRef}
            placeholder="e.g. Infrastructure & EPC Ltd."
          />
        </div>
      </div>

      <div className="form-row-2">
        <div className="form-group">
          <label htmlFor="email">
            Email <span className="req" aria-hidden="true">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="e.g. procurement@company.com"
            ref={emailRef}
            className={errors.email ? "is-invalid" : undefined}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onInput={() => clearError("email")}
            required
          />
          <span className="form-error" id="email-error" aria-live="polite">
            {errors.email}
          </span>
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            autoComplete="tel"
            ref={phoneRef}
            placeholder="e.g. +91 98192 78530"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="serviceType">
          Product / Requirement Category <span className="req" aria-hidden="true">*</span>
        </label>
        <div className="select-wrap">
          <select
            id="serviceType"
            name="serviceType"
            ref={serviceTypeRef}
            defaultValue={CONTACT_SERVICE_TYPES[0]}
            required
          >
            {CONTACT_SERVICE_TYPES.map((service) => (
              <option value={service} key={service}>
                {service}
              </option>
            ))}
          </select>
          <ChevronDownIcon
            className="select-chevron"
            width={16}
            height={16}
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="message">Project Details / Message</label>
        <textarea
          id="message"
          name="message"
          ref={messageRef}
          rows={5}
          placeholder="Share product dimensions, galvanizing micron requirements, or delivery location..."
        />
      </div>

      <div className="form-group form-check-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            id="acceptTerms"
            name="acceptTerms"
            ref={acceptTermsRef}
            aria-invalid={Boolean(errors.acceptTerms)}
            aria-describedby={errors.acceptTerms ? "terms-error" : undefined}
            onChange={() => clearError("acceptTerms")}
            required
          />
          <span className="checkbox-box" aria-hidden="true" />
          <span>I agree to be contacted by PARCO Engineers regarding this enquiry.</span>
        </label>
        <span className="form-error" id="terms-error" aria-live="polite">
          {errors.acceptTerms}
        </span>
      </div>

      <div className="form-submit-row">
        <button type="submit" className="btn btn-primary btn-send" disabled={submitting}>
          {submitting ? "Sending..." : "Send Enquiry"}
        </button>
        {errors.form && (
          <div className="form-error" role="alert">
            {errors.form}
          </div>
        )}
        <div className="form-success-msg" role="status" aria-live="polite">
          {successMessage}
        </div>
      </div>
    </form>
  );
}
