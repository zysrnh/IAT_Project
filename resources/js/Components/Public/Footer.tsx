import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { createWhatsAppLink, NavItem, normalizeWhatsAppNumber, siteData } from '@/data/site';

export const Footer: React.FC = () => {
    const { props } = usePage();
    const { siteSettings, portalLinks: dbPortalLinks } = props as {
        siteSettings?: Record<string, string>;
        portalLinks?: NavItem[];
    };

    const address = siteSettings?.campus_address || siteData.contact.address;
    const phone = siteSettings?.phone || siteData.contact.phone;
    const email = siteSettings?.email || siteData.contact.email;
    const officeHours = siteSettings?.office_hours || siteData.contact.officeHours;
    const waNumber = normalizeWhatsAppNumber(siteSettings?.whatsapp_number ?? siteData.contact.whatsappNumber);
    const waLink = createWhatsAppLink(siteData.contact.whatsappDefaultMessage, waNumber);
    const portalLinks = (dbPortalLinks && dbPortalLinks.length > 0 ? dbPortalLinks : siteData.portalLinks) ?? [];

    return (
        <footer className="w-full bg-[var(--emerald-deep)] text-[var(--paper)] border-t border-[var(--emerald)]">
            <div className="container-editorial py-16 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
                    {/* Kolom 1: Identitas + Alamat */}
                    <div className="md:col-span-5 space-y-4 text-left">
                        <p className="font-serif text-[1.375rem] font-semibold text-[var(--paper)] leading-[1.3]">
                            {siteData.program.fullName}
                        </p>
                        <p className="text-[1rem] text-[var(--paper)]/85">
                            {siteData.program.degree}, {siteData.program.institutionName}
                        </p>
                        {address && (
                            <p className="text-[0.9375rem] text-[var(--paper)]/80 max-w-[44ch] leading-[1.7] pt-2">
                                {address}
                            </p>
                        )}
                    </div>

                    {/* Kolom 2: Navigasi & Portal */}
                    <div className="md:col-span-3 space-y-6 text-left">
                        <div className="space-y-4">
                            <h3 className="font-serif text-[1.125rem] font-semibold text-[var(--paper)]">
                                Navigasi
                            </h3>
                            <ul className="space-y-2.5 text-[1rem]">
                                {siteData.navigation.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className="text-[var(--paper)]/85 hover:text-[var(--paper)] border-b border-transparent hover:border-[var(--brass)] pb-0.5 transition-colors duration-200"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {portalLinks.length > 0 && (
                            <div className="space-y-4 pt-4 border-t border-[var(--paper)]/15">
                                <h3 className="font-serif text-[1.125rem] font-semibold text-[var(--paper)]">
                                    Portal
                                </h3>
                                <ul className="space-y-2.5 text-[1rem]">
                                    {portalLinks.map((item) => (
                                        <li key={item.label}>
                                            <a
                                                href={item.href}
                                                target={item.href.startsWith('http') ? '_blank' : undefined}
                                                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                                className="text-[var(--paper)]/85 hover:text-[var(--paper)] border-b border-transparent hover:border-[var(--brass)] pb-0.5 transition-colors duration-200"
                                            >
                                                {item.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Kolom 3: Kontak */}
                    <div className="md:col-span-4 space-y-4 text-left">
                        <h3 className="font-serif text-[1.125rem] font-semibold text-[var(--paper)]">
                            Kontak
                        </h3>
                        <div className="space-y-2.5 text-[0.9375rem] text-[var(--paper)]/85 leading-[1.7]">
                            {phone && (
                                <p>
                                    Telepon: {phone}
                                </p>
                            )}
                            {email && (
                                <p>
                                    Email:{' '}
                                    <a
                                        href={`mailto:${email}`}
                                        className="text-[var(--paper)] border-b border-[var(--paper)]/40 hover:border-[var(--brass)] transition-colors duration-200"
                                    >
                                        {email}
                                    </a>
                                </p>
                            )}
                            {waLink && waNumber && (
                                <p>
                                    WhatsApp:{' '}
                                    <a
                                        href={waLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[var(--paper)] border-b border-[var(--paper)]/40 hover:border-[var(--brass)] transition-colors duration-200"
                                    >
                                        +{waNumber}
                                    </a>
                                </p>
                            )}
                            {officeHours && (
                                <p>
                                    Jam layanan: {officeHours}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-[var(--paper)]/15 text-[0.875rem] text-[var(--paper)]/70 text-left">
                    {siteData.program.fullName}, {siteData.program.institutionName}
                </div>
            </div>
        </footer>
    );
};
