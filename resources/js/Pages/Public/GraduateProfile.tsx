import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/Public/Button';
import { SectionHeading } from '@/Components/Public/SectionHeading';
import { createWhatsAppLink, siteData } from '@/data/site';

interface PageEntry {
    title: string;
    content: string;
}

interface GraduateProfileProps {
    dbPage?: PageEntry | null;
}

export default function GraduateProfile({ dbPage }: GraduateProfileProps) {
    const { props } = usePage();
    const siteSettings = (props as { siteSettings?: Record<string, string> }).siteSettings;

    const { graduateProfiles } = siteData.curriculum;
    const waLink = createWhatsAppLink(
        siteData.contact.whatsappDefaultMessage,
        siteSettings?.whatsapp_number
    );
    const registerHref = siteData.contact.registrationUrl ?? waLink ?? '/kontak';

    return (
        <PublicLayout>
            <Head>
                <title>{`Profil lulusan — ${siteData.program.fullName} ${siteData.program.institutionName}`}</title>
                <meta
                    name="description"
                    content={`Profil lulusan dan capaian kompetensi ${siteData.program.fullName} ${siteData.program.institutionName}.`}
                />
            </Head>

            <section className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial text-left">
                    <h1>Profil lulusan</h1>
                    <div className="mt-4 w-16 h-[2px] bg-[var(--brass)]" aria-hidden="true" />
                    <p className="mt-6 text-[var(--muted)] max-w-[68ch] leading-[1.7]">
                        Kompetensi dan peran lulusan {siteData.program.fullName}, {siteData.program.institutionName}.
                    </p>
                </div>
            </section>

            <section className="bg-[var(--surface)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial text-left">
                    {graduateProfiles && graduateProfiles.length > 0 ? (
                        <ul className="border-t border-[var(--line)] divide-y divide-[var(--line)] max-w-[68ch]">
                            {graduateProfiles.map((item, idx) => (
                                <li key={idx} className="py-4 text-[var(--ink)] leading-[1.7]">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    ) : dbPage ? (
                        <div
                            className="space-y-4 max-w-[68ch] text-[var(--ink)] leading-[1.7]"
                            dangerouslySetInnerHTML={{ __html: dbPage.content }}
                        />
                    ) : (
                        <p className="text-[var(--muted)] max-w-[68ch]">
                            Data profil lulusan Program Studi IAT belum diisi. Pengelola dapat melengkapinya melalui menu Profil dan Halaman di panel admin.
                        </p>
                    )}
                </div>
            </section>

            <section className="bg-[var(--paper)] section-editorial">
                <div className="container-editorial text-left">
                    <SectionHeading
                        title="Pendaftaran mahasiswa baru"
                        description="Konsultasikan pendaftaran Program Studi IAT bersama sekretariat program studi."
                    />
                    <div className="mt-8">
                        <Button href={registerHref}>Daftar sekarang</Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
