import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/Public/Button';
import { Figure } from '@/Components/Public/Figure';
import { SectionHeading } from '@/Components/Public/SectionHeading';
import { NewsItem, siteData } from '@/data/site';

interface NewsProps {
    dbNews?: NewsItem[];
}

export default function News({ dbNews }: NewsProps) {
    const newsList = (dbNews && dbNews.length > 0 ? dbNews : siteData.news) ?? [];
    const featured = newsList[0] ?? null;
    const rest = newsList.slice(1);

    return (
        <PublicLayout>
            <Head>
                <title>{`Berita — ${siteData.program.fullName} ${siteData.program.institutionName}`}</title>
                <meta
                    name="description"
                    content={`Berita dan pengumuman kegiatan akademik ${siteData.program.fullName} ${siteData.program.institutionName}.`}
                />
            </Head>

            {/* Judul Halaman */}
            <section className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial text-left">
                    <h1>Berita</h1>
                    <div className="mt-4 w-16 h-[2px] bg-[var(--brass)]" aria-hidden="true" />
                    <p className="mt-6 text-[var(--muted)] max-w-[68ch] leading-[1.7]">
                        Kabar kegiatan akademik, seminar, dan pengumuman resmi Program Studi IAT {siteData.program.institutionName}.
                    </p>
                </div>
            </section>

            {/* Daftar Berita */}
            <section className="bg-[var(--surface)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial text-left">
                    {featured ? (
                        <>
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                                {featured.photoUrl && (
                                    <div className="lg:col-span-7">
                                        <Link href={`/berita/${featured.slug}`} className="block">
                                            <Figure
                                                src={featured.photoUrl}
                                                alt={featured.title}
                                                ratio="3/2"
                                                hoverZoom={true}
                                            />
                                        </Link>
                                    </div>
                                )}

                                <div className={featured.photoUrl ? 'lg:col-span-5 text-left' : 'lg:col-span-9 text-left'}>
                                    <p className="text-[0.875rem] text-[var(--muted)]">
                                        {featured.publishedAt}
                                    </p>
                                    <h2 className="mt-2">
                                        <Link href={`/berita/${featured.slug}`} className="link">
                                            {featured.title}
                                        </Link>
                                    </h2>
                                    <p className="mt-4 text-[var(--ink)] max-w-[68ch] leading-[1.7]">
                                        {featured.excerpt}
                                    </p>
                                    <div className="mt-6">
                                        <Button variant="secondary" href={`/berita/${featured.slug}`}>
                                            Baca selengkapnya
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {rest.length > 0 && (
                                <div className="mt-14 border-t border-[var(--line)] divide-y divide-[var(--line)]">
                                    {rest.map((item) => (
                                        <article
                                            key={item.id}
                                            className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline text-left"
                                        >
                                            <p className="md:col-span-3 text-[0.875rem] text-[var(--muted)]">
                                                {item.publishedAt}
                                            </p>
                                            <div className="md:col-span-9">
                                                <h3 className="text-[1.25rem]">
                                                    <Link href={`/berita/${item.slug}`} className="link">
                                                        {item.title}
                                                    </Link>
                                                </h3>
                                                <p className="mt-1.5 text-[var(--muted)] line-clamp-1 max-w-[68ch]">
                                                    {item.excerpt}
                                                </p>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <p className="text-[var(--muted)] max-w-[68ch]">
                            Belum ada berita yang dipublikasikan.
                        </p>
                    )}
                </div>
            </section>

            {/* Satu Ajakan Utama */}
            <section className="bg-[var(--paper)] section-editorial">
                <div className="container-editorial text-left">
                    <SectionHeading
                        title="Hubungi sekretariat program studi"
                        description="Sampaikan pertanyaan atau permohonan informasi kegiatan akademik melalui halaman kontak."
                    />
                    <div className="mt-8">
                        <Button href="/kontak">Hubungi kami</Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
