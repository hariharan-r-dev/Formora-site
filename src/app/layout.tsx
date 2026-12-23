import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Formora: free forms with unlimited responses",
  description:
    "Free forms for startups, freelancers and colleges. Screen candidates, collect product feedback or ask for a star rating, with unlimited responses.",
  // There is no logo yet, so the page ships without a browser icon.
  icons: { icon: "data:," },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} antialiased`}>
      {/* Browser extensions such as ColorZilla add attributes to body before React loads. */}
      <body className="bg-cream font-sans text-ink" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
