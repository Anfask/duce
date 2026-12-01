"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChevronDown, Loader2 } from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { Button } from "@/components/ui/button";
import { careersData } from "@/content/careers";
import { cn } from "@/lib/utils";

const applicationSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  role: z.string().min(1, "Please select a role."),
  portfolioUrl: z
    .string()
    .url("Please enter a valid URL (including https://).")
    .or(z.literal("")),
  experience: z.string().min(1, "Please select your experience range."),
  note: z
    .string()
    .min(
      20,
      "Please share a short note about your background (at least 20 characters)."
    ),
});

type ApplicationFormValues = z.infer<typeof applicationSchema>;

const fieldClass =
  "h-11 w-full border-b border-slate-300 bg-transparent px-0 text-sm text-[#0A1120] placeholder:text-slate-500 transition-colors focus:border-[#083183] focus:outline-none";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CareersExperience() {
  const [expandedId, setExpandedId] = useState<string>(careersData.openings[0].id);
  const [submittedData, setSubmittedData] = useState<ApplicationFormValues | null>(
    null
  );
  const [submitError, setSubmitError] = useState<string | null>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const { getLenis } = useLenis();
  const roleRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      role: careersData.openings[0].title,
      portfolioUrl: "",
      experience: "",
      note: "",
    },
  });

  const scrollElementIntoComfortView = (el: HTMLElement | null, offset = -112) => {
    if (!el) return;
    const lenis = getLenis();
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(el, {
        offset,
        duration: prefersReduced ? 0 : 0.75,
      });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }
  };

  const handleToggleRole = (jobId: string) => {
    const isCurrentlyOpen = expandedId === jobId;
    if (isCurrentlyOpen) {
      setExpandedId("");
      return;
    }

    setExpandedId(jobId);

    // Gently auto-scroll slightly so the newly expanded job description is clearly visible
    window.setTimeout(() => {
      const roleEl = roleRefs.current[jobId];
      if (!roleEl) return;

      const rect = roleEl.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const desiredOffset = -112;

      // Always nudge smoothly if the expanded content extends near/below the viewport
      // or if the role header sits above the comfortable upper-third reading zone
      if (rect.top < 96 || rect.bottom > viewportH - 48 || rect.top > viewportH * 0.42) {
        scrollElementIntoComfortView(roleEl, desiredOffset);
      }
    }, 120);
  };

  const handleSelectRoleForApplication = (roleTitle: string) => {
    setValue("role", roleTitle, { shouldValidate: true });
    const formEl = document.getElementById("career-application");
    scrollElementIntoComfortView(formEl, -104);
  };

  const onSubmit = async (data: ApplicationFormValues) => {
    setSubmitError(null);
    const apiBase = process.env.NEXT_PUBLIC_LARAVEL_API_URL;

    if (apiBase) {
      try {
        const res = await fetch(`${apiBase.replace(/\/$/, "")}/api/careers/apply`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) {
          throw new Error("Unable to submit application right now.");
        }
      } catch (err) {
        setSubmitError(
          err instanceof Error
            ? err.message
            : "Network error while submitting application."
        );
        return;
      }
    } else {
      await new Promise((r) => setTimeout(r, 350));
    }

    setSubmittedData(data);
    reset();
  };

  return (
    <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
      {/* Left: Open Roles — Hairline Editorial Accordion */}
      <div className="lg:col-span-7">
        <div className="mb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0C556D]">
            Opportunities
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#0A1120] sm:text-4xl">
            Engineering &amp; Design Roles
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569]">
            Select any role below to inspect responsibilities, requirements, and apply directly.
          </p>
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {careersData.openings.map((job) => {
            const isOpen = expandedId === job.id;
            return (
              <div
                key={job.id}
                ref={(node) => {
                  roleRefs.current[job.id] = node;
                }}
                className="scroll-mt-28"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => handleToggleRole(job.id)}
                  className="group flex w-full items-start justify-between gap-4 py-6 text-left transition-colors cursor-pointer"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                      <span className="font-mono font-semibold uppercase tracking-[0.12em] text-[#0C556D]">
                        {job.department}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span>{job.type}</span>
                      <span className="text-slate-400">·</span>
                      <span>{job.location}</span>
                    </div>
                    <h3
                      className={cn(
                        "mt-2 font-display text-xl font-semibold tracking-[-0.015em] transition-colors sm:text-2xl",
                        isOpen
                          ? "text-[#083183]"
                          : "text-[#0A1120] group-hover:text-[#083183]"
                      )}
                    >
                      {job.title}
                    </h3>
                  </div>
                  <ChevronDown
                    className={cn(
                      "mt-2 h-5 w-5 shrink-0 text-slate-500 transition-transform duration-300",
                      isOpen && "rotate-180 text-[#083183]"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`${job.id}-content`}
                      initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mb-8 border-l-2 border-[#083183] pt-1 pb-2 pl-6">
                        <p className="text-sm leading-relaxed text-[#334155] sm:text-base">
                          {job.summary}
                        </p>

                        <div className="mt-6 grid gap-8 sm:grid-cols-2">
                          <div>
                            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0A1120]">
                              Responsibilities
                            </h4>
                            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#334155]">
                              {job.responsibilities.map((r) => (
                                <li key={r} className="flex items-start gap-2.5">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#083183]" />
                                  <span>{r}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0A1120]">
                              Requirements
                            </h4>
                            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#334155]">
                              {job.requirements.map((req) => (
                                <li key={req} className="flex items-start gap-2.5">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#309A5F]" />
                                  <span>{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-7">
                          <Button
                            type="button"
                            variant="brand"
                            size="sm"
                            onClick={() => handleSelectRoleForApplication(job.title)}
                          >
                            Apply for This Role
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Open Unboxed Sticky Application Form */}
      <div
        id="career-application"
        className="scroll-mt-28 lg:sticky lg:top-28 lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-12"
      >
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0C556D]">
          Application Form
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[#0A1120]">
          Introduce Yourself
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
          Share your engineering or design background, portfolio link, and preferred
          role.
        </p>

        {submittedData ? (
          <div className="mt-8 border-l-2 border-[#309A5F] pl-6">
            <h3 className="font-display text-lg font-semibold text-[#0A1120]">
              Application Received
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#334155]">
              Thank you, {submittedData.fullName}. Your application for{" "}
              <span className="font-medium text-[#0A1120]">{submittedData.role}</span>{" "}
              has been validated and recorded.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-5"
              onClick={() => setSubmittedData(null)}
            >
              Submit Another Application
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6" noValidate>
            <div>
              <label
                htmlFor="career-name"
                className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
              >
                Full Name *
              </label>
              <input
                id="career-name"
                type="text"
                {...register("fullName")}
                placeholder="Your full name"
                className={fieldClass}
              />
              {errors.fullName && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="career-email"
                className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
              >
                Email Address *
              </label>
              <input
                id="career-email"
                type="email"
                {...register("email")}
                placeholder="you@domain.com"
                className={fieldClass}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="career-role"
                className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
              >
                Role *
              </label>
              <select
                id="career-role"
                {...register("role")}
                className={fieldClass}
              >
                {careersData.openings.map((job) => (
                  <option key={job.id} value={job.title}>
                    {job.title}
                  </option>
                ))}
                <option value="General Engineering / Design Application">
                  General Engineering / Design Application
                </option>
              </select>
              {errors.role && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.role.message}
                </p>
              )}
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="career-exp"
                  className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
                >
                  Experience *
                </label>
                <select
                  id="career-exp"
                  {...register("experience")}
                  className={fieldClass}
                >
                  <option value="">Select range</option>
                  <option value="0-2 years">0–2 years</option>
                  <option value="2-5 years">2–5 years</option>
                  <option value="5+ years">5+ years</option>
                </select>
                {errors.experience && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.experience.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="career-portfolio"
                  className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
                >
                  GitHub / Portfolio URL
                </label>
                <input
                  id="career-portfolio"
                  type="url"
                  {...register("portfolioUrl")}
                  placeholder="https://"
                  className={fieldClass}
                />
                {errors.portfolioUrl && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.portfolioUrl.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="career-note"
                className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-700"
              >
                About Your Work *
              </label>
              <textarea
                id="career-note"
                rows={4}
                {...register("note")}
                placeholder="Tell us about systems you have designed, engineered, or shipped..."
                className="w-full border-b border-slate-300 bg-transparent py-2.5 text-sm text-[#0A1120] placeholder:text-slate-500 transition-colors focus:border-[#083183] focus:outline-none"
              />
              {errors.note && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.note.message}
                </p>
              )}
            </div>

            {submitError && (
              <p className="border-l-2 border-red-500 pl-3 text-xs font-medium text-red-700">
                {submitError}
              </p>
            )}

            <Button
              type="submit"
              variant="brand"
              size="lg"
              disabled={isSubmitting}
              className="w-full"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <span>Submit Application</span>
              )}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
