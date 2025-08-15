import type {Metadata} from "next";

import {Outfit} from "next/font/google";
import "./globals.css";
import Image from "next/image";

const outfitSans = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit-sans",
});

export const metadata: Metadata = {
  title: "Code Sharing App",
  description: "Share code snippets with your friends",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfitSans.variable} pb-24 antialiased`}>
        <div
          className="min-h-screen bg-cover bg-center bg-no-repeat"
          style={{backgroundImage: "url(/assets/img/Hero-Background-notecode@2x.png)"}}
        >
          <header className="mb-4 px-4 py-6">
            <Image
              alt="logo"
              className="mx-auto"
              height={50}
              src="/assets/svg/NoteCodeLogo.svg"
              width={140}
            />
            <div className="mx-auto mt-10 text-center">
              <p className="mb-3 text-3xl font-bold text-foreground">Create & Share</p>
              <p className="text-4xl font-bold text-foreground">Your Code easily</p>
            </div>
          </header>
          <main className="mx-auto max-w-screen-lg px-4">{children}</main>
        </div>
      </body>
    </html>
  );
}
