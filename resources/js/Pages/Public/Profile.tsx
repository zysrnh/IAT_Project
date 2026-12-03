import React from 'react';
import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/Public/Button';
import { Figure } from '@/Components/Public/Figure';
import { SectionHeading } from '@/Components/Public/SectionHeading';
import { siteData } from '@/data/site';

export default function Profile() {
    const { headOfProgram, vision, mission, legalities, title, intro } = siteData.profile;
    const hasSpeech = Boolean(headOfProgram.name || headOfProgram.quote || (headOfProgram.speech && headOfProgram.speech.length > 0));
    const hasVision = Boolean(vision);
    const hasMission = Boolean(mission && mission.length > 0);
    const hasLegalities = Boolean(legalities && legalities.length > 0);

    return (
        <PublicLayout>
            <Head>
                <title>{`${title} — ${siteData.program.institutionName}`}</title>
                <meta
                    name="description"
                    content={`Profil, visi, misi, dan legalitas ${siteData.program.fullName} ${siteData.program.institutionName}.`}
                />
            </Head>

            {/* Judul Halaman */}
            <section className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial text-left">
                    <h1 className="max-w-[22ch]">{title}</h1>
                    <div className="mt-4 w-16 h-[2px] bg-[var(--brass)]" aria-hidden="true" />
                    {intro && (
                        <p className="mt-6 text-[var(--muted)] max-w-[68ch] leading-[1.7]">
                            {intro}
                        </p>
                    )}
                </div>
            </section>

            {/* Sambutan Ketua Prodi */}
            {hasSpeech && (
                <section className="bg-[var(--surface)] section-editorial border-b border-[var(--line)]">
                    <div className="container-editorial">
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
                                <SectionHeading title="Sambutan ketua program studi" />

                                {headOfProgram.quote && (
                                    <blockquote className="mt-6 pl-6 border-l-2 border-[var(--brass)] font-serif text-[1.375rem] leading-[1.45] text-[var(--emerald)] max-w-[54ch]">
                                        {headOfProgram.quote}
                                    </blockquote>
                                )}

                                {headOfProgram.speech && headOfProgram.speech.length > 0 && (
                                    <div className="mt-6 space-y-4 max-w-[68ch] text-[var(--ink)] leading-[1.7]">
                                        {headOfProgram.speech.map((paragraph, idx) => (
                                            <p key={idx}>{paragraph}</p>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Visi & Misi */}
            {(hasVision || hasMission) && (
                <section className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                    <div className="container-editorial space-y-16 text-left">
                        {hasVision && (
                            <div>
                                <SectionHeading title="Visi" />
                                <p className="mt-5 font-serif text-[1.375rem] leading-[1.5] text-[var(--ink)] max-w-[60ch]">
                                    {vision}
                                </p>
                            </div>
                        )}

                        {hasMission && mission && (
                            <div className={hasVision ? 'pt-12 border-t border-[var(--line)]' : ''}>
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
                    </div>
                </section>
            )}

            {/* Legalitas & Akreditasi (Tabel Dua Kolom Polos) */}
            {hasLegalities && legalities && (
                <section className="bg-[var(--surface)] section-editorial border-b border-[var(--line)]">
                    <div className="container-editorial text-left">
                        <SectionHeading title="Legalitas dan akreditasi" />
                        <div className="mt-8 max-w-[760px] overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <tbody>
                                    {legalities.map((row, idx) => (
                                        <tr key={idx} className="border-t border-b border-[var(--line)]">
                                            <th className="py-4 pr-8 font-medium text-[var(--muted)] w-1/3 align-top">
                                                {row.label}
                                            </th>
                                            <td className="py-4 text-[var(--ink)] font-medium">
                                                {row.value}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            )}

            {/* Satu Ajakan Utama */}
            <section className="bg-[var(--paper)] section-editorial">
                <div className="container-editorial text-left">
                    <SectionHeading
                        title="Lihat sebaran mata kuliah"
                        description="Pelajari struktur kurikulum dan mata kuliah yang ditempuh mahasiswa Program Studi IAT."
                    />
                    <div className="mt-8">
                        <Button href="/kurikulum">Lihat kurikulum</Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
