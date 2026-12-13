import { Playfair_Display, DM_Sans, Tajawal } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata = {
  title: "FAYROZ — A Little World Made For You",
  description: "A gentle birthday keepsake dedicated to Fayroz.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      dir="auto"
      suppressHydrationWarning
      className={`${playfair.variable} ${dmSans.variable} ${tajawal.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen overflow-x-clip bg-[#FFF9F5] font-sans text-[#59434B] antialiased selection:bg-[#F5DCE3] selection:text-[#59434B]"
      >
        {children}
      </body>
    </html>
  );
}