import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/widget/Header";
import { SnsButtons } from "@/widget/SnsButtons";
import Footer from "@/widget/Footer";
import FirebaseProvider from "@/context/FireBaseProvider";

export const metadata: Metadata = {
  title: "퓨린피부과",
  description: "Generated Sean Park",
  
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <FirebaseProvider>
        <body className={`snap-y snap-mandatory overflow-y-scroll h-screen`}>
          <Header />
          {children}
          <SnsButtons />
          <Footer />
        </body>
      </FirebaseProvider>
    </html>
  );
}
