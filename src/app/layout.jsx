import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const headingFont = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const bodyFont = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans" });

export const metadata = {
  title: "Resume Builder",
  description: "Build a clean, ATS-friendly resume and download it as a PDF.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="bg-desk font-body text-ink antialiased">{children}</body>
    </html>
  );
}