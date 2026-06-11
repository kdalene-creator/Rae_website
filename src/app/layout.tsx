import type { Metadata } from "next";
import Script from "next/script";
import TopBar from "@/components/TopBar";
import Logo from "@/components/Logo";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Rae Cartiae — Natural Hair Specialist",
  description: "Expert 4C hair care guidance, ebooks, and services by Rae Cartiae.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://app.snipcart.com" />
        <link rel="stylesheet" href="https://cdn.snipcart.com/themes/v3.7.1/default/snipcart.css" />
      </head>
      <body>
        <TopBar />
        <Logo />
        <NavBar />
        <main>{children}</main>
        <Footer />
        <Script src="https://cdn.snipcart.com/themes/v3.7.1/default/snipcart.js" strategy="afterInteractive" />
        <div hidden id="snipcart" data-api-key="YOUR_SNIPCART_PUBLIC_API_KEY" data-config-modal-style="side" />
      </body>
    </html>
  );
}
