import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-roboto",
});

export const metadata = {
  title: "Simplifying Compliance For Research Analysts",
  description:
    "Streamline regulatory compliance for research analysts with clarity, hassle-free filings, and risk prevention.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${roboto.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-roboto">{children}</body>
    </html>
  );
}
