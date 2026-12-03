import React, { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import { createWhatsAppLink, siteData } from '@/data/site';

export const FloatingWhatsApp: React.FC = () => {
    const { props } = usePage();
    const siteSettings = (props as { siteSettings?: Record<string, string> }).siteSettings;
    const [visible, setVisible] = useState(false);

    const waLink = createWhatsAppLink(
        siteData.contact.whatsappDefaultMessage,
        siteSettings?.whatsapp_number
    );

    useEffect(() => {
        const onScroll = () => {
            setVisible(window.scrollY > 300);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    if (!waLink) {
        return null;
    }

    return (
        <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Tanya lewat WhatsApp"
            title="Tanya lewat WhatsApp"
            className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-[2px] bg-[var(--emerald)] hover:bg-[var(--emerald-deep)] text-white flex items-center justify-center border border-[var(--emerald-deep)] transition-[opacity,transform,background-color] duration-250 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                visible
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 translate-y-2 pointer-events-none'
            }`}
        >
            {/* Lucide-style thin stroke MessageCircle */}
            <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
        </a>
    );
};
