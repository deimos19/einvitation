/**
 * Utility helpers for date formatting, countdown calculation,
 * ICS calendar generation, and frontend-only RSVP links.
 */

export function parseEventDateTime(dateStr, timeStr = "10:00 AM") {
  if (!dateStr) return null;
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) return null;

  let hours = 10;
  let minutes = 0;

  if (timeStr) {
    const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
    if (match) {
      hours = parseInt(match[1], 10);
      minutes = parseInt(match[2], 10);
      const meridiem = match[3]?.toUpperCase();
      if (meridiem === "PM" && hours < 12) hours += 12;
      if (meridiem === "AM" && hours === 12) hours = 0;
    }
  }

  return new Date(year, month - 1, day, hours, minutes, 0);
}

export function formatWeddingDate(dateStr) {
  const dateObj = parseEventDateTime(dateStr, "12:00 PM");
  if (!dateObj) {
    return {
      dayName: "",
      monthName: "",
      dayNumber: "",
      year: "",
      fullDate: dateStr || "",
    };
  }

  const dayName = dateObj.toLocaleDateString("en-US", { weekday: "long" });
  const monthName = dateObj.toLocaleDateString("en-US", { month: "long" });
  const dayNumber = dateObj.toLocaleDateString("en-US", { day: "2-digit" });
  const year = String(dateObj.getFullYear());

  return {
    dayName,
    monthName,
    dayNumber,
    year,
    fullDate: `${dayName}, ${monthName} ${parseInt(dayNumber, 10)}, ${year}`,
  };
}

export function calculateTimeRemaining(dateStr, timeStr) {
  const target = parseEventDateTime(dateStr, timeStr);
  if (!target) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }

  const now = new Date();
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

function toICSDate(dateObj) {
  const pad = (n) => String(n).padStart(2, "0");
  return (
    dateObj.getFullYear() +
    pad(dateObj.getMonth() + 1) +
    pad(dateObj.getDate()) +
    "T" +
    pad(dateObj.getHours()) +
    pad(dateObj.getMinutes()) +
    pad(dateObj.getSeconds())
  );
}

function escapeICS(text = "") {
  return String(text)
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function downloadICSFile({ title, date, time, venue, address, description }) {
  const start = parseEventDateTime(date, time);
  if (!start) return;

  // Default 3-hour duration
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
  const uid = `wedding-${date}-${Math.random().toString(36).slice(2, 9)}@invitation.local`;

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Luxury Muslim Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${toICSDate(new Date())}`,
    `DTSTART:${toICSDate(start)}`,
    `DTEND:${toICSDate(end)}`,
    `SUMMARY:${escapeICS(title)}`,
    `LOCATION:${escapeICS(`${venue}${address ? `, ${address}` : ""}`)}`,
    `DESCRIPTION:${escapeICS(description || title)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function buildRSVPMessage({ groomName, brideName, formData }) {
  const statusLabel =
    formData.attendance === "accept"
      ? "Joyfully Accept"
      : "Regretfully Decline";

  const lines = [
    `Assalamu Alaikum,`,
    `RSVP for the Wedding of ${groomName} & ${brideName}`,
    ``,
    `Guest Name: ${formData.name}`,
    `Response: ${statusLabel}`,
  ];

  if (formData.attendance === "accept") {
    lines.push(`Number of Attendees: ${formData.guests}`);
  }
  if (formData.phone) {
    lines.push(`Phone: ${formData.phone}`);
  }
  if (formData.message) {
    lines.push(`Message / Dua: ${formData.message}`);
  }

  return lines.join("\n");
}

export function buildWhatsAppRSVPUrl({ whatsappNumber, groomName, brideName, formData }) {
  const cleanNumber = (whatsappNumber || "").replace(/[^\d]/g, "");
  const message = encodeURIComponent(
    buildRSVPMessage({ groomName, brideName, formData })
  );
  return cleanNumber
    ? `https://wa.me/${cleanNumber}?text=${message}`
    : `https://wa.me/?text=${message}`;
}

export function buildMailtoRSVPUrl({ email, groomName, brideName, formData }) {
  const subject = encodeURIComponent(
    `RSVP: Wedding of ${groomName} & ${brideName} — ${formData.name}`
  );
  const body = encodeURIComponent(
    buildRSVPMessage({ groomName, brideName, formData })
  );
  return `mailto:${email || ""}?subject=${subject}&body=${body}`;
}
