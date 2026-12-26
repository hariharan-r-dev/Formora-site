import type { Metadata } from "next";
import { Geist } from "next/font/google";
import FormoraEmbeds from "@/components/formora-embeds";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Proves to Google Search Console that we own the site. Keep it there.
  verification: { google: "5adzQ_6SlbXoCS1xANhEgrwP9x-HTOH4Y_-fFwHDvAg" },
  title: "Formora: free forms with unlimited responses",
  description:
    "Free forms for startups, freelancers and colleges. Screen candidates, collect product feedback or ask for a star rating, with unlimited responses.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} antialiased`}>
      {/* Browser extensions such as ColorZilla add attributes to body before React loads. */}
      <body className="bg-cream font-sans text-ink" suppressHydrationWarning>
        {children}
        <FormoraEmbeds />
      </body>
    </html>
  );
}
