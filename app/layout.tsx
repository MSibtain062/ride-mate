import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ride Mate | Your ride, made better",
  description:
    "Find a ride, share the journey, and get where you’re going with Ride Mate.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
