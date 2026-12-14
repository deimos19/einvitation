import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send, Mail, Check, Users, MessageSquareHeart } from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";
import {
  buildWhatsAppRSVPUrl,
  buildMailtoRSVPUrl,
} from "../utils/weddingHelpers";
import { CornerArabesque, OrnamentalDivider } from "./Ornaments";

/**
 * Section 09 — Frontend-only RSVP
 * Composes guest details into a WhatsApp message (preferred) or mailto link.
 * Never claims backend persistence.
 */
export function RSVPForm() {
  const prefersReducedMotion = useReducedMotion();
  const { rsvp, groom, bride } = weddingConfig;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    attendance: "accept",
    guests: 2,
    message: "",
  });

  const [submittedChannel, setSubmittedChannel] = useState(null);
  const [error, setError] = useState("");

  if (!rsvp?.enabled) return null;

  const validateAndLaunch = (channel) => {
    if (!formData.name.trim()) {
      setError("Please enter your full name before sending your RSVP.");
      return;
    }
    setError("");

    const payload = {
      groomName: groom.name,
      brideName: bride.name,
      formData,
    };

    if (channel === "whatsapp") {
      const waUrl = buildWhatsAppRSVPUrl({
        whatsappNumber: rsvp.whatsappNumber,
        ...payload,
      });
      window.open(waUrl, "_blank", "noopener,noreferrer");
      setSubmittedChannel("WhatsApp");
    } else {
      const mailUrl = buildMailtoRSVPUrl({
        email: rsvp.email,
        ...payload,
      });
      window.location.href = mailUrl;
      setSubmittedChannel("Email");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    validateAndLaunch("whatsapp");
  };

  return (
    <section
      id="rsvp"
      aria-label="RSVP"
      className="relative py-16 sm:py-24 px-4 sm:px-6"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="relative mx-auto rounded-sm border border-[#B08D57]/45 bg-[#FAF6ED] px-5 py-10 sm:px-8 sm:py-12 shadow-[0_20px_50px_-20px_rgba(48,35,33,0.18)]"
      >
        <CornerArabesque position="top-left" className="absolute top-2.5 left-2.5" />
        <CornerArabesque position="top-right" className="absolute top-2.5 right-2.5" />
        <CornerArabesque position="bottom-left" className="absolute bottom-2.5 left-2.5" />
        <CornerArabesque position="bottom-right" className="absolute bottom-2.5 right-2.5" />

        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#B08D57] font-medium">
            Kindly Respond
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#302321]">
            RSVP
          </h2>
          {rsvp.deadline && (
            <p className="mt-2 text-xs sm:text-sm text-[#56352F]">
              Please confirm your presence by{" "}
              <span className="font-medium text-[#7B263A]">{rsvp.deadline}</span>
            </p>
          )}
          <OrnamentalDivider className="my-6" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* Attendance Confirmation */}
          <fieldset>
            <legend className="mb-2.5 block text-xs font-semibold uppercase tracking-[0.2em] text-[#56352F]">
              Will You Be Attending?
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, attendance: "accept" }))
                }
                className={`flex items-center justify-center gap-2 rounded-sm border px-4 py-3.5 text-sm font-medium transition-all ${
                  formData.attendance === "accept"
                    ? "border-[#7B263A] bg-[#7B263A] text-[#FAF6ED] shadow-sm"
                    : "border-[#D7C4A0] bg-[#F5EFE2]/60 text-[#302321] hover:border-[#B08D57]"
                }`}
              >
                <Check className="h-4 w-4" />
                Joyfully Accept
              </button>

              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, attendance: "decline" }))
                }
                className={`flex items-center justify-center gap-2 rounded-sm border px-4 py-3.5 text-sm font-medium transition-all ${
                  formData.attendance === "decline"
                    ? "border-[#56352F] bg-[#56352F] text-[#FAF6ED] shadow-sm"
                    : "border-[#D7C4A0] bg-[#F5EFE2]/60 text-[#302321] hover:border-[#B08D57]"
                }`}
              >
                Regretfully Decline
              </button>
            </div>
          </fieldset>

          {/* Guest Name */}
          <div>
            <label
              htmlFor="rsvp-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-[#56352F]"
            >
              Guest Name <span className="text-[#7B263A]">*</span>
            </label>
            <input
              id="rsvp-name"
              type="text"
              required
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, name: e.target.value }));
                if (error) setError("");
              }}
              className="w-full rounded-sm border border-[#D7C4A0] bg-[#F5EFE2]/60 px-4 py-3 text-sm text-[#302321] placeholder:text-[#56352F]/45 focus:border-[#7B263A] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Phone & Number of Attendees */}
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label
                htmlFor="rsvp-phone"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-[#56352F]"
              >
                Phone Number <span className="font-normal opacity-70">(Optional)</span>
              </label>
              <input
                id="rsvp-phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, phone: e.target.value }))
                }
                className="w-full rounded-sm border border-[#D7C4A0] bg-[#F5EFE2]/60 px-4 py-3 text-sm text-[#302321] placeholder:text-[#56352F]/45 focus:border-[#7B263A] focus:bg-white focus:outline-none"
              />
            </div>

            {formData.attendance === "accept" && (
              <div>
                <label
                  htmlFor="rsvp-guests"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-[#56352F]"
                >
                  Number of Attendees
                </label>
                <div className="relative">
                  <Users className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B08D57]" />
                  <select
                    id="rsvp-guests"
                    value={formData.guests}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        guests: Number(e.target.value),
                      }))
                    }
                    className="w-full appearance-none rounded-sm border border-[#D7C4A0] bg-[#F5EFE2]/60 pl-10 pr-4 py-3 text-sm text-[#302321] focus:border-[#7B263A] focus:bg-white focus:outline-none"
                  >
                    {Array.from(
                      { length: rsvp.maxGuests || 6 },
                      (_, i) => i + 1
                    ).map((count) => (
                      <option key={count} value={count}>
                        {count} {count === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Optional Message / Dua */}
          <div>
            <label
              htmlFor="rsvp-message"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#56352F]"
            >
              <MessageSquareHeart className="h-3.5 w-3.5 text-[#B08D57]" />
              Blessings or Message{" "}
              <span className="font-normal opacity-70">(Optional)</span>
            </label>
            <textarea
              id="rsvp-message"
              rows={3}
              placeholder="Write a warm note or dua for the couple..."
              value={formData.message}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, message: e.target.value }))
              }
              className="w-full resize-none rounded-sm border border-[#D7C4A0] bg-[#F5EFE2]/60 px-4 py-3 text-sm text-[#302321] placeholder:text-[#56352F]/45 focus:border-[#7B263A] focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-[#7B263A]">
              {error}
            </p>
          )}

          {/* Submission Buttons (WhatsApp Preferred + Email Alternative) */}
          <div className="flex flex-col gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#7B263A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6ED] shadow-sm transition-all hover:bg-[#5C1A29] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
            >
              <Send className="h-4 w-4" />
              Send RSVP via WhatsApp
            </button>

            {rsvp.email && (
              <button
                type="button"
                onClick={() => validateAndLaunch("email")}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B08D57] bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#302321] transition-all hover:bg-[#B08D57] hover:text-[#FAF6ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
              >
                <Mail className="h-4 w-4" />
                Send via Email
              </button>
            )}
          </div>

          <p className="text-center text-[11px] leading-relaxed text-[#56352F]/70">
            Your RSVP opens directly in WhatsApp or your email app with your
            details prefilled — no account or server storage is used.
          </p>

          {submittedChannel && (
            <div
              role="status"
              className="rounded-sm border border-[#273C32]/30 bg-[#273C32]/10 px-4 py-3 text-center text-xs font-medium text-[#273C32]"
            >
              JazakAllahu Khayran! Your prefilled RSVP has been prepared for{" "}
              {submittedChannel}. Please press send in the opened app to deliver
              it to the family.
            </div>
          )}
        </form>
      </motion.div>
    </section>
  );
}
