import type { ReactNode } from "react";
import { siteMetadata } from "./_meta/site";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import AccessibleNavigation from "../components/navigation/accessible-navigation";

import ImmersiveWorld from "./_sections/immersive-world";

import PortfolioNavigation from "../components/navigation/portfolio-navigation";

import { WorldProvider } from "../world/providers/world-provider";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

interface RootLayoutProps {
    children: ReactNode;
}

export const metadata = siteMetadata;

export default function RootLayout({
    children,
}: RootLayoutProps) {
    return (
        <html lang="en" className="dark">
            <body
                className={`
                    ${geistSans.variable}
                    ${geistMono.variable}
                    antialiased
                `}
            >


                <WorldProvider>
                    <main className="relative h-dvh w-full overflow-hidden">

                        <AccessibleNavigation />

                        <PortfolioNavigation />

                        <section
                            id="world"
                            className="relative h-dvh w-full"
                        >
                            <ImmersiveWorld />
                        </section>

                        {children}
                    </main>
                </WorldProvider>
            </body>
        </html>
    );
}
