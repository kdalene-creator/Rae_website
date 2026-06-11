import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Rae Cartiae — Natural Hair Specialist",
  description:
    "Expert 4C hair care guidance, ebooks, and services by Rae Cartiae.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
