import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { getLocalBusinessSchema } from "@/lib/schema";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingMobileCTA from "@/components/layout/FloatingMobileCTA";
import ExitIntentModal from "@/components/forms/ExitIntentModal";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Washington HVAC Heating Service | Orting, WA",
  description: "Fast, reliable heating & air conditioning services in Orting, Puyallup, Bonney Lake, and surrounding areas. Licensed, insured local experts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const businessSchema = getLocalBusinessSchema();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-primary font-sans">
        {/* Sticky Header */}
        <Header />
        
        {/* Main Content */}
        <main className="flex-grow">{children}</main>
        
        {/* Footer */}
        <Footer />
        
        {/* Floating Mobile CTA */}
        <FloatingMobileCTA />

        {/* Exit Intent Modal */}
        <ExitIntentModal />
      </body>
    </html>
  );
}
