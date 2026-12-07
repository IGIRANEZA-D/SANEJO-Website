export const site = {
  name: "SANEJO Agribusiness Ltd",
  description: "Fresh tomatoes, cucumbers and bell peppers grown with care in Gakoro, Musanze, Rwanda.",
  phone: "+250 784 053 502", whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "250784053502", email: "sanejoagribusiness@gmail.com",
  address: "Musasa, Gacaca, Gakoro, Musanze District, Rwanda", founder: "Jean De Dieu Tuyambaze",
  registered: "30 March 2021", showPrices: false, testimonialsEnabled: false, openingHours: "Contact us for availability",
  social: { instagram: "https://www.instagram.com/sanejoagribusiness2026?utm_source=qr&knvt=Z3g4bmhsc2YzdW02", facebook: "https://www.facebook.com/share/19BvLhmdAV/", tiktok: "https://vm.tiktok.com/ZS9PVDJPWRhyv-RwrSP/", x: "https://x.com/Sanejoenterpri2" },
};
export const partners = ["RAB", "UNES-Ruhengeri", "Equity Bank", "Fatima Hotel", "Ministry of Youth"].map(name => ({ name, permission: "pending permission" as const }));
export const products = [
  { name: "Tomatoes", note: "Fresh, carefully selected tomatoes for the market and table.", season: "Ask about availability", art: "tomato" },
  { name: "Cucumbers", note: "Clean, crisp cucumbers grown with care.", season: "Ask about availability", art: "cucumber" },
  { name: "Bell peppers", note: "Colorful peppers selected for quality and freshness.", season: "Ask about availability", art: "pepper" },
];
export const galleryItems = ["Growing together", "A closer look at the harvest", "Fresh from the greenhouse", "Learning in the demonstration farm", "Careful grading", "Vegetables grown with care", "Training in the field", "Growing through every season", "Harvest day", "A place to learn", "From planting to picking", "Rooted in Rwanda"];
