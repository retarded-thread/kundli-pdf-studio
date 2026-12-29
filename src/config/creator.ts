export interface CreatorConfig {
  brandName: string;
  creatorName: string;
  handle: string;
  portraitUrl: string;
  accentColor: string;
  secondaryColor: string;
  reportPriceInr: number;
  originalPriceInr: number;
  checkoutUrl: string;
  consultationUpsellUrl: string;
  whatsappNumber: string;
  upiId: string;
  footerDisclaimer: string;
}

export const CREATOR_CONFIG: CreatorConfig = {
  brandName: "Jyotish Vani Studio",
  creatorName: "Acharya Devansh Trivedi",
  handle: "@acharyadevansh",
  portraitUrl:
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
  accentColor: "#5C1A1B",
  secondaryColor: "#C68B2C",
  reportPriceInr: 199,
  originalPriceInr: 499,
  checkoutUrl:
    process.env.NEXT_PUBLIC_CHECKOUT_URL ??
    "https://superprofile.bio/vp/2027-kundli-report",
  consultationUpsellUrl: "https://topmate.io/acharyadevansh",
  whatsappNumber: "919876543210",
  upiId: process.env.NEXT_PUBLIC_UPI_ID ?? "acharya.devansh@upi",
  footerDisclaimer:
    "This report is prepared strictly as a traditional Vedic Jyotish interpretation for personal reflection and cultural guidance. It does not constitute medical, legal, or financial advice and does not guarantee specific examination, career, or life outcomes.",
};
