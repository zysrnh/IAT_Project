import React from 'react';
import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/Public/Button';
import { SectionHeading } from '@/Components/Public/SectionHeading';
import { siteData } from '@/data/site';

interface PageEntry {
    title: string;
    content: string;
}

interface VisionMissionProps {
    dbPage?: PageEntry | null;
}

export default function VisionMission({ dbPage }: VisionMissionProps) {
    const { vision, mission } = siteData.profile;
    const hasStatic = Boolean(vision || (mission && mission.length > 0));

    return (
        <PublicLayout>
            <Head>
                <title>{`Visi dan misi — ${siteData.program.fullName} ${siteData.program.institutionName}`}</title>
                <meta
                    name="description"
                    content={`Visi dan misi ${siteData.program.fullName} ${siteData.program.institutionName}.`}
                />
            </Head>

            <section className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial text-left">
                    <h1>Visi dan misi</h1>
                    <div className="mt-4 w-16 h-[2px] bg-[var(--brass)]" aria-hidden="true" />
                    <p className="mt-6 text-[var(--muted)] max-w-[68ch] leading-[1.7]">
                        Arah pengembangan keilmuan dan pengabdian {siteData.program.fullName}, {siteData.program.institutionName}.
                    </p>
                </div>
            </section>

            <section className="bg-[var(--surface)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial space-y-14 text-left">
                    {hasStatic ? (
                        <>
                            {vision && (
                                <div>
                                    <SectionHeading title="Visi" />
                                    <p className="mt-5 font-serif text-[1.375rem] leading-[1.5] text-[var(--ink)] max-w-[60ch]">
                                        {vision}
                                    </p>
                                </div>
                            )}

                            {mission && mission.length > 0 && (
                                <div className={vision ? 'pt-12 border-t border-[var(--line)]' : ''}>
                                    <SectionHeading title="Misi" />
                                    <ol className="mt-6 space-y-4 max-w-[68ch] list-decimal list-outside pl-6 text-[var(--ink)] leading-[1.7]">
                                        {mission.map((item, idx) => (
                                            <li key={idx} className="pl-2">
                                                {item}
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            )}
                        </>
                    ) : dbPage ? (
                        <div
                            className="space-y-4 max-w-[68ch] text-[var(--ink)] leading-[1.7]"
                            dangerouslySetInnerHTML={{ __html: dbPage.content }}
                        />
                    ) : (
                        <p className="text-[var(--muted)] max-w-[68ch]">
                            Konten visi dan misi Program Studi IAT belum diisi. Pengelola dapat melengkapinya melalui menu Profil dan Halaman di panel admin.
                        </p>
                    )}
                </div>
            </section>

            <section className="bg-[var(--paper)] section-editorial">
                <div className="container-editorial text-left">
                    <SectionHeading
                        title="Lihat struktur kurikulum"
                        description="Pelajari sebaran mata kuliah yang mendukung pencapaian visi dan misi program studi."
                    />
                    <div className="mt-8">
                        <Button href="/kurikulum">Lihat kurikulum</Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
