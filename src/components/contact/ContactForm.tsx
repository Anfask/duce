"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { servicesData } from "@/content/services";

const contactSchema = z.object({
  fullName: z.string().min(2, "Please provide your full name."),
  email: z.string().email("Please enter a valid work or personal email."),
  organization: z.string().min(2, "Please enter your company or institution name."),
  phone: z.string().optional(),
  service: z.string().min(1, "Please select a primary service or solution."),
  budgetRange: z.string().min(1, "Please select an estimated budget range."),
  timeline: z.string().min(1, "Please select a target timeline."),
  projectDescription: z
    .string()
    .min(
      25,
      "Please describe your project goals and scope (at least 25 characters)."
    ),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const budgetOptions = [
  "Under $10,000 (Discovery / Focused Build)",
  "$10,000 – $25,000 (Custom Platform / MVP)",
  "$25,000 – $60,000 (Enterprise System / ERP)",
  "$60,000+ (Multi-Phase Digital Transformation)",
  "To Be Scoped During Discovery",
];

const timelineOptions = [
  "Immediate (Within 30 days)",
  "Near-Term (1–3 months)",
  "Planned Quarter (3–6 months)",
  "Exploratory / Architecture Advisory",
];

const fieldClass =
  "h-11 w-full border-b border-slate-300 bg-transparent px-0 text-sm text-[#0A1120] placeholder:text-slate-500 transition-colors focus:border-[#083183] focus:outline-none";

export function ContactForm() {
  const searchParams = useSearchParams();
  const [submitted, setSubmitted] = useState<ContactFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      organization: "",
      phone: "",
      service: "",
      budgetRange: "",
      timeline: "",
      projectDescription: "",
    },
  });

  useEffect(() => {
    const prefillService = searchParams.get("service") || searchParams.get("topic");
    if (prefillService) {
      const matched = servicesData.find(
        (s) => s.title.toLowerCase() === prefillService.toLowerCase()
      );
      if (matched) {
        setValue("service", matched.title);
      } else {
        setValue("service", "Custom Software Development");
        setValue(
          "projectDescription",
          `Interested in discussing: ${prefillService}. `
        );
      }
    }
  }, [searchParams, setValue]);

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitError(null);
    const apiBase = process.env.NEXT_PUBLIC_LARAVEL_API_URL;

    if (apiBase) {
      try {
        const res = await fetch(`${apiBase.replace(/\/$/, "")}/api/enquiries`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) {
          throw new Error("We could not submit your enquiry right now. Please retry.");
        }
      } catch (err) {
        setSubmitError(
          err instanceof Error ? err.message : "Network error submitting enquiry."
        );
        return;
      }
    } else {
      await new Promise((r) => setTimeout(r, 350));
    }

    setSubmitted(data);
    reset();
  };

  if (submitted) {
    return (
      <div className="border-l-2 border-[#309A5F] py-2 pl-6 sm:pl-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#309A5F]">
          Confirmation
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[#0A1120]">
          Project Enquiry Received
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#475569]">
          Thank you, {submitted.fullName}. Your enquiry regarding{" "}
          <span className="font-medium text-[#0A1120]">{submitted.service}</span>{" "}
          for{" "}
          <span className="font-medium text-[#0A1120]">{submitted.organization}</span>{" "}
          has been validated and recorded.
        </p>

        <div className="mt-6 grid gap-4 border-y border-slate-200 py-5 text-xs text-slate-600 sm:grid-cols-2">
          <div>
            <span className="font-medium text-[#0A1120]">Budget Range: </span>
            <span>{submitted.budgetRange}</span>
          </div>
          <div>
            <span className="font-medium text-[#0A1120]">Timeline: </span>
            <span>{submitted.timeline}</span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="md"
          className="mt-6"
          onClick={() => setSubmitted(null)}
        >
          Send Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="mb-10 border-b border-slate-200 pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
          Project Enquiry
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[#0A1120] sm:text-3xl">
          Tell Us About Your Project
        </h2>
        <p className="mt-2 text-sm text-[#475569]">
          Share your objectives, service requirements, and scope so our engineering
          team can prepare a clear consultation.
        </p>
      </div>

      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            {...register("fullName")}
            placeholder="Your full name"
            className={fieldClass}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            {...register("email")}
            placeholder="name@organization.com"
            className={fieldClass}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-org"
            className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
          >
            Company / Institution *
          </label>
          <input
            id="contact-org"
            type="text"
            {...register("organization")}
            placeholder="Organization name"
            className={fieldClass}
          />
          {errors.organization && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.organization.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
          >
            Telephone (Optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            {...register("phone")}
            placeholder="Include country code"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-service"
            className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
          >
            Service or Solution Required *
          </label>
          <select
            id="contact-service"
            {...register("service")}
            className={fieldClass}
          >
            <option value="">Select primary capability</option>
            {servicesData.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Education / Examination Platform">
              Education / Examination Platform
            </option>
            <option value="Event / Digital Registration System">
              Event / Digital Registration System
            </option>
          </select>
          {errors.service && (
            <p className="mt-1.5 text-xs text-red-600">{errors.service.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-budget"
            className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
          >
            Estimated Budget Range *
          </label>
          <select
            id="contact-budget"
            {...register("budgetRange")}
            className={fieldClass}
          >
            <option value="">Select budget range</option>
            {budgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.budgetRange && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.budgetRange.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-timeline"
            className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
          >
            Target Timeline *
          </label>
          <select
            id="contact-timeline"
            {...register("timeline")}
            className={fieldClass}
          >
            <option value="">Select timeline</option>
            {timelineOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.timeline && (
            <p className="mt-1.5 text-xs text-red-600">{errors.timeline.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-description"
            className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
          >
            Project Description &amp; Goals *
          </label>
          <textarea
            id="contact-description"
            rows={5}
            {...register("projectDescription")}
            placeholder="Describe your current workflow, target users, integrations, or technical objectives..."
            className="w-full border-b border-slate-300 bg-transparent py-2.5 text-sm text-[#0A1120] placeholder:text-slate-500 transition-colors focus:border-[#083183] focus:outline-none"
          />
          {errors.projectDescription && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.projectDescription.message}
            </p>
          )}
        </div>
      </div>

      {submitError && (
        <p className="mt-5 border-l-2 border-red-500 pl-3 text-xs text-red-700">
          {submitError}
        </p>
      )}

      <div className="mt-9 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-slate-500">
          All enquiries are handled confidentially under NDA when requested.
        </p>
        <Button
          type="submit"
          variant="brand"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting...</span>
            </>
          ) : (
            <span>Submit Project Enquiry</span>
          )}
        </Button>
      </div>
    </form>
  );
}
