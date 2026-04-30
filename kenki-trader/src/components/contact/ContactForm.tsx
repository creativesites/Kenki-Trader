"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, CheckCircle, AlertCircle, Send } from "lucide-react";
import { submitContact } from "@/actions/submitContact";
import { cn } from "@/lib/utils";

const schema = z.object({
  full_name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Please enter a subject"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

type FormValues = z.infer<typeof schema>;

const inputClass = (hasError: boolean) =>
  cn(
    "w-full rounded-lg px-4 py-2.5 text-sm border text-navy-950 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors bg-white",
    hasError ? "border-red-400" : "border-gray-300 hover:border-gray-400"
  );

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormValues) {
    setStatus("loading");
    const result = await submitContact(data);
    if (result.success) {
      setStatus("success");
      reset();
    } else {
      setStatus("error");
      setErrorMsg(result.error);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Result banner */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className={cn(
          "rounded-lg p-4 text-sm flex items-start gap-3",
          status === "success" ? "bg-green-50 border border-green-200 text-green-800" : "",
          status === "error" ? "bg-red-50 border border-red-200 text-red-800" : "",
          status !== "success" && status !== "error" ? "hidden" : ""
        )}
      >
        {status === "success" && (
          <>
            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Message sent!</p>
              <p className="mt-0.5 text-green-700">We will be in touch within 24 hours.</p>
            </div>
          </>
        )}
        {status === "error" && (
          <>
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p>{errorMsg}</p>
          </>
        )}
      </div>

      {/* Name + Email row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ct-name" className="block text-sm font-medium text-gray-700 mb-1.5">
            Full Name <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="ct-name"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.full_name}
            aria-describedby={errors.full_name ? "ct-name-err" : undefined}
            placeholder="Your name"
            className={inputClass(!!errors.full_name)}
            {...register("full_name")}
          />
          {errors.full_name && (
            <p id="ct-name-err" role="alert" className="mt-1 text-xs text-red-500">
              {errors.full_name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="ct-email" className="block text-sm font-medium text-gray-700 mb-1.5">
            Email <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="ct-email"
            type="email"
            autoComplete="email"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "ct-email-err" : undefined}
            placeholder="you@company.com"
            className={inputClass(!!errors.email)}
            {...register("email")}
          />
          {errors.email && (
            <p id="ct-email-err" role="alert" className="mt-1 text-xs text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      {/* Phone + Subject */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ct-phone" className="block text-sm font-medium text-gray-700 mb-1.5">
            Phone
          </label>
          <input
            id="ct-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 234 567 890"
            className={inputClass(false)}
            {...register("phone")}
          />
        </div>

        <div>
          <label htmlFor="ct-subject" className="block text-sm font-medium text-gray-700 mb-1.5">
            Subject <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="ct-subject"
            type="text"
            aria-required="true"
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? "ct-subject-err" : undefined}
            placeholder="e.g. Inquiry about excavators"
            className={inputClass(!!errors.subject)}
            {...register("subject")}
          />
          {errors.subject && (
            <p id="ct-subject-err" role="alert" className="mt-1 text-xs text-red-500">
              {errors.subject.message}
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="ct-message" className="block text-sm font-medium text-gray-700 mb-1.5">
          Message <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <textarea
          id="ct-message"
          rows={5}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "ct-message-err" : undefined}
          placeholder="Tell us what you are looking for — machine type, budget, destination, timeline..."
          className={inputClass(!!errors.message) + " resize-none"}
          {...register("message")}
        />
        {errors.message && (
          <p id="ct-message-err" role="alert" className="mt-1 text-xs text-red-500">
            {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading" || status === "success"}
        className="flex items-center gap-2 bg-navy-950 hover:bg-navy-900 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
        data-analytics-event="lead_start_quote"
        data-analytics-section="contact"
        data-analytics-label="submit_contact_form"
        data-analytics-type="primary"
        data-analytics-destination="form"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : status === "success" ? (
          <>
            <CheckCircle className="w-4 h-4" aria-hidden="true" />
            Message Sent
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
