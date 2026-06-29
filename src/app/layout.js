import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "pratima@portfolio:~",
  description:
    "Pratima Rajbanshi — Computer Science student & builder. Woman in tech building bold things.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${mono.variable} font-mono`}>{children}</body>
    </html>
  );
}
