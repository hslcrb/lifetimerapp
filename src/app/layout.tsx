import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lifetimer | A Minimalist Perspective on Time",
  description: "Visualize your life in weeks. A tool for reflection and mindfulness inspired by Dieter Rams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
