import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/Public/Button';
import { CourseTable } from '@/Components/Public/CourseTable';
import { SectionHeading } from '@/Components/Public/SectionHeading';
import { Tabs, TabItem } from '@/Components/Public/Tabs';
import { createWhatsAppLink, siteData } from '@/data/site';

interface PageEntry {
    title: string;
    content: string;
}

interface CurriculumProps {
    dbPages?: Record<string, PageEntry>;
}

export default function Curriculum({ dbPages }: CurriculumProps) {
    const { props } = usePage();
    const siteSettings = (props as { siteSettings?: Record<string, string> }).siteSettings;

    const { title, summary, semesters, graduateProfiles } = siteData.curriculum;
    const dbCurriculum = dbPages?.['kurikulum'] ?? null;
    const dbGraduate = dbPages?.['profil-lulusan'] ?? null;

    const summaryParts: string[] = [];
    if (summary.totalCredits !== null) summaryParts.push(`${summary.totalCredits} SKS`);
    if (summary.studyDuration) summaryParts.push(summary.studyDuration);
    if (summary.degreeTitle) summaryParts.push(`Gelar ${summary.degreeTitle}`);

    const tabItems: TabItem[] = (semesters ?? []).map((sem) => ({
        id: `sem-${sem.semester}`,
        label: sem.label || `Semester ${sem.semester}`,
        content: <CourseTable courses={sem.courses} />,
    }));

    const waLink = createWhatsAppLink(
        'Halo Admin Program Studi IAT IAI Persis Bandung, saya ingin menanyakan informasi kurikulum dan perkuliahan.',
        siteSettings?.whatsapp_number
    );
    const registerHref = siteData.contact.registrationUrl ?? waLink ?? '/kontak';

    return (
        <PublicLayout>
            <Head>
                <title>{`${title} — ${siteData.program.fullName} ${siteData.program.institutionName}`}</title>
                <meta
                    name="description"
                    content={`Struktur kurikulum, sebaran mata kuliah per semester, dan profil lulusan ${siteData.program.fullName} ${siteData.program.institutionName}.`}
                />
            </Head>

            {/* Judul Halaman & Ringkasan Angka */}
            <section className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial text-left">
                    <h1>{title}</h1>
                    <div className="mt-4 w-16 h-[2px] bg-[var(--brass)]" aria-hidden="true" />
                    {summaryParts.length > 0 && (
                        <p className="mt-6 text-[1.125rem] text-[var(--muted)]">
                            {summaryParts.join(', ')}
                        </p>
                    )}
                </div>
            </section>

            {/* Tab Semester & Tabel Mata Kuliah */}
            {(tabItems.length > 0 || dbCurriculum) && (
                <section id="mata-kuliah" className="bg-[var(--surface)] section-editorial border-b border-[var(--line)]">
                    <div className="container-editorial text-left">
                        <SectionHeading title="Mata kuliah" className="mb-8" />
                        {tabItems.length > 0 ? (
                            <Tabs items={tabItems} />
                        ) : dbCurriculum ? (
                            <div
                                className="space-y-4 max-w-[68ch] text-[var(--ink)] leading-[1.7]"
                                dangerouslySetInnerHTML={{ __html: dbCurriculum.content }}
                            />
                        ) : null}
                    </div>
                </section>
            )}

            {/* Profil Lulusan */}
            {((graduateProfiles && graduateProfiles.length > 0) || dbGraduate) && (
                <section id="profil-lulusan" className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                    <div className="container-editorial text-left">
                        <SectionHeading title="Profil lulusan" />
                        {graduateProfiles && graduateProfiles.length > 0 ? (
                            <ul className="mt-8 border-t border-[var(--line)] divide-y divide-[var(--line)] max-w-[68ch]">
                                {graduateProfiles.map((profileItem, idx) => (
                                    <li key={idx} className="py-4 text-[var(--ink)] leading-[1.7]">
                                        {profileItem}
                                    </li>
                                ))}
                            </ul>
                        ) : dbGraduate ? (
                            <div
                                className="mt-8 space-y-4 max-w-[68ch] text-[var(--ink)] leading-[1.7]"
                                dangerouslySetInnerHTML={{ __html: dbGraduate.content }}
                            />
                        ) : null}
                    </div>
                </section>
            )}

            {/* Satu Ajakan Utama */}
            <section className="bg-[var(--surface)] section-editorial">
                <div className="container-editorial text-left">
                    <SectionHeading
                        title="Pendaftaran mahasiswa baru"
                        description="Konsultasikan persyaratan pendaftaran Program Studi IAT bersama sekretariat program studi."
                    />
                    <div className="mt-8">
                        <Button href={registerHref}>Daftar sekarang</Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
