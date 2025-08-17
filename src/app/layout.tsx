'use client';

import type { Metadata } from "next";
import "./globals.css";
import { PrivyProvider } from '@privy-io/react-auth';

const metadata: Metadata = {
  title: "Parrot For Instagram",
  description: "Cross-post your content from Instagram to Zora and start earning right now!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-helvetica">
        <PrivyProvider
          appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID || ""}
          config={{
            loginMethods: ['farcaster'],
            appearance: {
              theme: 'light',
              accentColor: '#676FFF',
            },
          }}
        >
          {children}
        </PrivyProvider>
      </body>
    </html>
  );
}
