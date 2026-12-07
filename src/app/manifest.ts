import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest { return { name: "SANEJO Agribusiness", short_name: "SANEJO", description: "Fresh from our greenhouses, all year round.", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#2e7d32", icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }] }; }
