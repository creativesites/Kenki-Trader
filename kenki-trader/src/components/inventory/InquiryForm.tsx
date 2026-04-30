"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MessageCircle, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { submitInquiry } from "@/actions/submitInquiry";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

interface InquiryFormProps {
  productId?: string;
  productName?: string;
}

export function InquiryForm({ productId, productName }: InquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      message: productName
        ? `Hello, I am interested in the ${productName}. Please send more details including availability and shipping options.`
        : "",
    },
  });

  async function onSubmit(data: FormValues) {
    setStatus("loading");
    setErrorMessage("");

    const result = await submitInquiry({
      ...data,
      product_id: productId,
      product_name: productName,
    });

    if (result.success) {
      setStatus("success");
      reset();
    } else {
      setStatus("error");
      setErrorMessage(result.error);
    }
  }

  return (
    <div className="bg-navy-950 rounded-xl p-6 text-white">
      <h2 className="text-lg font-semibold mb-1">Get a Quote</h2>
      <p className="text-navy-300 text-sm mb-5">
        Send us your enquiry and we will respond within 24 hours.
      </p>

      {/* Result region — aria-live announces to screen readers */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className={cn(
          "rounded-lg p-4 mb-5 text-sm flex items-start gap-3 transition-all",
          status === "success" ? "bg-green-900/50 text-green-200" : "",
          status === "error" ? "bg-red-900/50 text-red-200" : "",
          status !== "success" && status !== "error" ? "hidden" : ""
        )}
      >
        {status === "success" && (
          <>
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Enquiry sent!</p>
              <p className="text-green-300 mt-0.5">
                We have received your request and will be in touch within 24 hours.
              </p>
            </div>
          </>
        )}
        {status === "error" && (
          <>
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p>{errorMessage}</p>
          </>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Name */}
        <div>
          <label htmlFor="inq-name" className="block text-sm font-medium text-navy-200 mb-1.5">
            Full Name <span aria-hidden="true" className="text-amber-400">*</span>
          </label>
          <input
            id="inq-name"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "inq-name-error" : undefined}
            className={cn(
              "w-full rounded-md px-3 py-2 text-sm bg-white/10 border text-white placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors",
              errors.name ? "border-red-500" : "border-white/20 hover:border-white/30"
            )}
            placeholder="Your full name"
            {...register("name")}
          />
          {errors.name && (
            <p id="inq-name-error" role="alert" className="mt-1 text-xs text-red-400">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="inq-email" className="block text-sm font-medium text-navy-200 mb-1.5">
            Email Address <span aria-hidden="true" className="text-amber-400">*</span>
          </label>
          <input
            id="inq-email"
            type="email"
            autoComplete="email"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "inq-email-error" : undefined}
            className={cn(
              "w-full rounded-md px-3 py-2 text-sm bg-white/10 border text-white placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors",
              errors.email ? "border-red-500" : "border-white/20 hover:border-white/30"
            )}
            placeholder="you@company.com"
            {...register("email")}
          />
          {errors.email && (
            <p id="inq-email-error" role="alert" className="mt-1 text-xs text-red-400">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone + Company (side by side on wider screens) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="inq-phone" className="block text-sm font-medium text-navy-200 mb-1.5">
              Phone
            </label>
            <input
              id="inq-phone"
              type="tel"
              autoComplete="tel"
              className="w-full rounded-md px-3 py-2 text-sm bg-white/10 border border-white/20 hover:border-white/30 text-white placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors"
              placeholder="+1 234 567 890"
              {...register("phone")}
            />
          </div>
          <div>
            <label htmlFor="inq-company" className="block text-sm font-medium text-navy-200 mb-1.5">
              Company
            </label>
            <input
              id="inq-company"
              type="text"
              autoComplete="organization"
              className="w-full rounded-md px-3 py-2 text-sm bg-white/10 border border-white/20 hover:border-white/30 text-white placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors"
              placeholder="Your company name"
              {...register("company")}
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="inq-message" className="block text-sm font-medium text-navy-200 mb-1.5">
            Message <span aria-hidden="true" className="text-amber-400">*</span>
          </label>
          <textarea
            id="inq-message"
            rows={4}
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "inq-message-error" : undefined}
            className={cn(
              "w-full rounded-md px-3 py-2 text-sm bg-white/10 border text-white placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none transition-colors",
              errors.message ? "border-red-500" : "border-white/20 hover:border-white/30"
            )}
            {...register("message")}
          />
          {errors.message && (
            <p id="inq-message-error" role="alert" className="mt-1 text-xs text-red-400">
              {errors.message.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-navy-950 font-semibold text-sm px-4 py-3 rounded-md transition-colors"
          data-analytics-event="lead_start_quote"
          data-analytics-section="product_detail"
          data-analytics-label="submit_inquiry_form"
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
              Enquiry Sent
            </>
          ) : (
            <>
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Send Enquiry
            </>
          )}
        </button>

        <p className="text-xs text-center text-navy-400">
          Or{" "}
          <a
            href={`https://wa.me/818036580510?text=${encodeURIComponent(
              productName
                ? `Hello Kenki Trader! I am interested in the ${productName}. Can you provide more details?`
                : "Hello Kenki Trader! I am interested in your machinery."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 underline underline-offset-2 transition-colors"
            data-analytics-event="lead_start_quote"
            data-analytics-section="product_detail"
            data-analytics-label="whatsapp_fallback"
            data-analytics-type="secondary"
            data-analytics-destination="whatsapp"
          >
            chat directly on WhatsApp
          </a>
        </p>
      </form>
    </div>
  );
}
