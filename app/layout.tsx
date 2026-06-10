import type { Metadata } from "next";
import "./globals.css";
import Providers from "./components/Providers";
import { NotificationProvider } from "./components/Notification";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "FrameForge | Video & Image Studio",
  description:
    "Upload, enhance, transform, and share beautiful video and image content.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <Providers>
          <NotificationProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </NotificationProvider>
        </Providers>
      </body>
    </html>
  );
}
