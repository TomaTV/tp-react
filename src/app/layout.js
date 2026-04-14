import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const space_grotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: "400",
});

export const metadata = {
  title: "TP React - Next.js",
  description: "TP de découverte",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      className={`${space_grotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
