/**
 * Central Wedding Configuration File
 * ----------------------------------
 * Edit all personal, ceremony, venue, gallery, RSVP, and theme details here
 * without modifying any individual React components.
 *
 * NOTE: Currently populated with sample placeholder data for demonstration.
 * Replace every field below with your actual wedding details before publishing.
 */

export const weddingConfig = {
  groom: {
    name: "Ajmal",
    heroName: "Ajmal Rasheed",
    fatherName: "Mr. Abdul Rasheed & Mrs. Shahubanath",
    title: "S/o",
  },

  bride: {
    name: "Sajna",
    heroName: "Sajna Sajeer",
    fatherName: "Mr. Sajeer E & Mrs. Shakeela",
    title: "D/o",
  },

  // Monogram initials stamped onto the burgundy wax seal & decorative crests
  initials: "A & S",

  couplePhoto: {
    enabled: false,
    url: "",
    alt: "Couple portrait placeholder",
  },

  invitation: {
    eyebrow: "A Special Invitation Awaits You",
    message:
      "With love and gratitude, we invite you to be part of our special day.",
    heroLabel: "Wedding",
    heroDateText: "17th January 2027",
    heroTagline: "An Invitation to Love, Faith & Blessings",
    announcementHeading: "Two Hearts, One Beautiful Beginning",
    announcementBody:
      "With the blessings of Almighty Allah and the warmth of our beloved families, we joyfully invite you to join us as two lives unite in faith, harmony, and devotion. Your presence and heartfelt prayers are the greatest gifts we could ask for.",
  },

  nikah: {
    enabled: true,
    title: "Nikah Ceremony",
    subtitle: "The Sacred Covenant",
    date: "2027-01-17",
    time: "10:30 AM",
    hijriDate: "8 Sha'ban 1448 AH",
    venue: "Grand Courtyard Hall",
    city: "Sample City",
    address: "123 Heritage Crescent Road, Sample District, City 000000",
    mapsUrl: "https://maps.google.com/?q=Grand+Courtyard+Hall",
    dressCode: "Modest Traditional / Formal Ivory & Gold",
  },

  walima: {
    enabled: true,
    title: "Walima Reception",
    subtitle: "A Feast of Gratitude & Joy",
    date: "2027-01-18",
    time: "07:00 PM",
    hijriDate: "9 Sha'ban 1448 AH",
    venue: "Royal Ivory Pavilion (Sample Venue)",
    address: "456 Pearl Garden Boulevard, Sample District, City 000000",
    mapsUrl: "https://maps.google.com/?q=Royal+Ivory+Pavilion",
    dressCode: "Evening Formal / Emerald & Champagne",
  },

  story: {
    enabled: true,
    eyebrow: "Written in Qadr",
    heading: "Our Story",
    subheading: "Every chapter guided by faith, gratitude, and grace",
    milestones: [
      {
        chapter: "Chapter I",
        dateLabel: "The Beginning",
        title: "First Crossing of Paths",
        description:
          "What began with a respectful introduction and warm conversations soon felt like something written long before we met.",
      },
      {
        chapter: "Chapter II",
        dateLabel: "Blessings & Harmony",
        title: "When Families Met",
        description:
          "With the warmth, wisdom, and heartfelt duas of both our families, two households came together in gratitude and joy.",
      },
      {
        chapter: "Chapter III",
        dateLabel: "The Promise",
        title: "A Covenant of Faith",
        description:
          "Putting our trust in Allah, we chose a shared journey of companionship, mercy, patience, and lifelong devotion.",
      },
      {
        chapter: "Chapter IV",
        dateLabel: "17th January 2027",
        title: "Our Nikah Day",
        description:
          "Surrounded by the prayers and presence of our loved ones, two souls step forward into one blessed destiny.",
      },
    ],
  },

  gallery: {
    enabled: true,
    heading: "Moments & Aesthetics",
    subheading: "A visual prelude to our celebration",
    images: [
      {
        id: "gal-1",
        src: "./images/gallery-1.jpg",
        alt: "Handcrafted ivory wedding stationery with antique brass pen and garden roses",
        caption: "Written in Gratitude",
        aspect: "portrait", // 3:4
        tilt: "-1.5deg",
      },
      {
        id: "gal-2",
        src: "./images/gallery-2.jpg",
        alt: "Islamic courtyard mihrab archway adorned with ivory florals and brass lanterns",
        caption: "The Sacred Archway",
        aspect: "landscape", // 4:3
        tilt: "1.2deg",
      },
      {
        id: "gal-3",
        src: "./images/gallery-3.jpg",
        alt: "Delicate bridal henna hands holding cream and burgundy roses",
        caption: "Henna & Silk",
        aspect: "square", // 1:1
        tilt: "-1deg",
      },
      {
        id: "gal-4",
        src: "./images/gallery-4.jpg",
        alt: "Candlelit Walima reception table with ivory linen and antique gold accents",
        caption: "Evening of Barakah",
        aspect: "tall", // 4:5
        tilt: "1.6deg",
      },
    ],
  },

  rsvp: {
    enabled: true,
    // International format without '+' or spaces, e.g. "919876543210"
    whatsappNumber: "919876543210",
    // Optional fallback email for mailto RSVP option
    email: "rsvp@example-wedding.com",
    deadline: "January 5, 2027",
    maxGuests: 6,
  },

  music: {
    // Set enabled: true and provide a local audio file path (e.g. "./audio/nasheed.mp3")
    // Music will only play after explicit user interaction.
    enabled: true,
    title: "Soft Instrumental Nasheed",
    artist: "Ambient Oud & Harp",
    // Uses a local Web Audio synthesized ambient chord progression when url is empty,
    // or plays the configured local audio file URL when provided.
    url: "",
  },

  theme: {
    primary: "#F5EFE2", // Ivory
    champagne: "#D7C4A0", // Champagne
    accent: "#B08D57", // Antique Gold
    secondary: "#7B263A", // Burgundy
    walnut: "#56352F", // Deep Walnut
    espresso: "#302321", // Espresso
    emerald: "#273C32", // Emerald Accent
  },
};
