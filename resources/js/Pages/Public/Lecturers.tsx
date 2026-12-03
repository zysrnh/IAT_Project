import React from 'react';
import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/Public/Button';
import { Figure } from '@/Components/Public/Figure';
import { SectionHeading } from '@/Components/Public/SectionHeading';
import { LecturerItem, siteData } from '@/data/site';

interface LecturersProps {
    dbLecturers?: LecturerItem[];
}

export default function Lecturers({ dbLecturers }: LecturersProps) {
    const lecturersList = (dbLecturers && dbLecturers.length > 0 ? dbLecturers : siteData.lecturers) ?? [];

    return (
        <PublicLayout>
            <Head>
                <title>{`Dosen — ${siteData.program.fullName} ${siteData.program.institutionName}`}</title>
                <meta
                    name="description"
                    content={`Daftar dosen pengampu dan bidang keahlian ${siteData.program.fullName} ${siteData.program.institutionName}.`}
                />
            </Head>

            {/* Judul Halaman */}
            <section className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial text-left">
                    <h1>Dosen</h1>
                    <div className="mt-4 w-16 h-[2px] bg-[var(--brass)]" aria-hidden="true" />
                    <p className="mt-6 text-[var(--muted)] max-w-[68ch] leading-[1.7]">
                        Tenaga pengajar dan pembimbing akademik Program Studi IAT {siteData.program.institutionName}.
                    </p>
                </div>
            </section>

            {/* Grid Dosen tanpa card */}
            <section className="bg-[var(--surface)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial text-left">
                    {lecturersList.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                            {lecturersList.map((lecturer, index) => (
                                <article key={lecturer.id ?? index} className="text-left">
                                    {lecturer.photoUrl && (
                                        <Figure
                                            src={lecturer.photoUrl}
                                            alt={`Foto ${lecturer.name}`}
                                            ratio="4/5"
                                            hoverZoom={true}
                                            className="mb-4"
                                        />
                                    )}
                                    <h3 className="text-[1.25rem] leading-[1.3]">
                                        {lecturer.name}
                                    </h3>
                                    {lecturer.role && (
                                        <p className="mt-1.5 text-[0.9375rem] text-[var(--muted)]">
                                            {lecturer.role}
                                        </p>
                                    )}
                                    {lecturer.nidn && (
                                        <p className="mt-1 text-[0.875rem] text-[var(--muted)] tabular-nums">
                                            NIDN {lecturer.nidn}
                                        </p>
                                    )}
                                    {lecturer.expertise && (
                                        <p className="mt-2 text-[0.9375rem] text-[var(--ink)] leading-[1.6]">
                                            {lecturer.expertise}
                                        </p>
                                    )}
                                </article>
                            ))}
                        </div>
                    ) : (
                        <p className="text-[var(--muted)] max-w-[68ch]">
                            Data dosen Program Studi IAT sedang diperbarui.
                        </p>
                    )}
                </div>
            </section>

            {/* Satu Ajakan Utama */}
            <section className="bg-[var(--paper)] section-editorial">
                <div className="container-editorial text-left">
                    <SectionHeading
                        title="Jadwal dan konsultasi akademik"
                        description="Hubungi sekretariat program studi untuk informasi jadwal bimbingan dan perkuliahan."
                    />
                    <div className="mt-8">
                        <Button href="/kontak">Hubungi kami</Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
