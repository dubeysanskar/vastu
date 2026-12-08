import { Playfair_Display, Outfit, DM_Mono, Lora } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans" });
const lora = Lora({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-brand" });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-mono" });

export const metadata = {
  title: "Vastu Consultant & Interior Designer in Kolkata | Sharmi's Vaastu Griha",
  description:
    "Personalized Vastu consultation and interior design services in Kolkata and West Bengal. Online consultations and scheduled site visits available.",
};

export const viewport = { themeColor: "#faf6ee" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${outfit.variable} ${dmMono.variable} ${lora.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
