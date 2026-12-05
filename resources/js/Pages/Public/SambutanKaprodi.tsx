import React from 'react';
import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/Public/Button';
import { Figure } from '@/Components/Public/Figure';
import { SectionHeading } from '@/Components/Public/SectionHeading';
import { siteData } from '@/data/site';

interface PageEntry {
    title: string;
    content: string;
}

interface SambutanKaprodiProps {
    dbPage?: PageEntry | null;
}

export default function SambutanKaprodi({ dbPage }: SambutanKaprodiProps) {
    const { headOfProgram } = siteData.profile;
    const hasStatic = Boolean(
        headOfProgram.name ||
        headOfProgram.quote ||
        (headOfProgram.speech && headOfProgram.speech.length > 0)
    );

    return (
        <PublicLayout>
            <Head>
                <title>{`Sambutan ketua prodi — ${siteData.program.fullName} ${siteData.program.institutionName}`}</title>
                <meta
                    name="description"
                    content={`Sambutan Ketua Program Studi ${siteData.program.fullName} ${siteData.program.institutionName}.`}
                />
            </Head>

            <section className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial text-left">
                    <h1>Sambutan ketua program studi</h1>
                    <div className="mt-4 w-16 h-[2px] bg-[var(--brass)]" aria-hidden="true" />
                    <p className="mt-6 text-[var(--muted)] max-w-[68ch] leading-[1.7]">
                        {siteData.program.fullName}, {siteData.program.institutionName}.
                    </p>
                </div>
            </section>

            <section className="bg-[var(--surface)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial">
                    {hasStatic || dbPage ? (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                            {headOfProgram.photoUrl && (
                                <div className="lg:col-span-5">
                                    <Figure
                                        src={headOfProgram.photoUrl}
                                        alt={headOfProgram.name ? `Foto ${headOfProgram.name}` : 'Ketua Program Studi IAT'}
                                        caption={
                                            headOfProgram.name
                                                ? `${headOfProgram.name}${headOfProgram.title ? `, ${headOfProgram.title}` : ''}`
                                                : null
                                        }
                                        ratio="4/5"
                                    />
                                </div>
                            )}

                            <div className={headOfProgram.photoUrl ? 'lg:col-span-7 text-left' : 'lg:col-span-9 text-left'}>
                                {headOfProgram.quote && (
                                    <blockquote className="mb-6 pl-6 border-l-2 border-[var(--brass)] font-serif text-[1.375rem] leading-[1.45] text-[var(--emerald)] max-w-[54ch]">
                                        {headOfProgram.quote}
                                    </blockquote>
                                )}

                                {headOfProgram.speech && headOfProgram.speech.length > 0 ? (
                                    <div className="space-y-4 max-w-[68ch] text-[var(--ink)] leading-[1.7]">
                                        {headOfProgram.speech.map((paragraph, idx) => (
                                            <p key={idx}>{paragraph}</p>
                                        ))}
                                    </div>
                                ) : dbPage ? (
                                    <div
                                        className="space-y-4 max-w-[68ch] text-[var(--ink)] leading-[1.7]"
                                        dangerouslySetInnerHTML={{ __html: dbPage.content }}
                                    />
                                ) : null}
                            </div>
                        </div>
                    ) : (
                        <p className="text-[var(--muted)] max-w-[68ch] text-left">
                            Sambutan Ketua Program Studi IAT belum diisi. Pengelola dapat melengkapinya melalui menu Profil dan Halaman di panel admin.
                        </p>
                    )}
                </div>
            </section>

            <section className="bg-[var(--paper)] section-editorial">
                <div className="container-editorial text-left">
                    <SectionHeading
                        title="Lihat profil program studi"
                        description="Ketahui lebih lanjut visi, misi, dan legalitas Program Studi IAT."
                    />
                    <div className="mt-8">
                        <Button href="/visi-misi">Lihat visi dan misi</Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
