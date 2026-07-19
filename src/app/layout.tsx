import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

export const metadata: Metadata = {
  title: "Beauty & Aesthetic Clinic by Beena Kanwal | Karachi",
  description:
    "Advanced aesthetic treatments in Gulshan-e-Iqbal, Karachi — Botox, fillers, laser hair removal, HydraFacial, PRP, acne scar treatment and more, led by Beena Kanwal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
