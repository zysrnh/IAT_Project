import React, { PropsWithChildren } from 'react';
import { Navbar } from '@/Components/Public/Navbar';
import { Footer } from '@/Components/Public/Footer';
import { FloatingWhatsApp } from '@/Components/Public/FloatingWhatsApp';

interface PublicLayoutProps {
    className?: string;
}

export default function PublicLayout({
    children,
    className = '',
}: PropsWithChildren<PublicLayoutProps>) {
    return (
        <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)] flex flex-col font-sans selection:bg-[var(--emerald)] selection:text-white">
            <Navbar />

            <main className={`flex-1 w-full ${className}`.trim()}>
                {children}
            </main>

            <Footer />
            <FloatingWhatsApp />
        </div>
    );
}
