import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/Public/Button';
import { Figure } from '@/Components/Public/Figure';
import { SectionHeading } from '@/Components/Public/SectionHeading';
import { createWhatsAppLink, LecturerItem, NewsItem, siteData } from '@/data/site';

interface WelcomeProps {
    dbLecturers?: LecturerItem[];
    dbNews?: NewsItem[];
}

export default function Welcome({ dbLecturers, dbNews }: WelcomeProps) {
    const { props } = usePage();
    const siteSettings = (props as { siteSettings?: Record<string, string> }).siteSettings;

    const waLink = createWhatsAppLink(
        siteData.contact.whatsappDefaultMessage,
        siteSettings?.whatsapp_number
    );
    const registerHref = siteData.contact.registrationUrl ?? waLink ?? '/kontak';

    const lecturersList = (dbLecturers && dbLecturers.length > 0 ? dbLecturers : siteData.lecturers) ?? [];
    const newsList = (dbNews && dbNews.length > 0 ? dbNews : siteData.news) ?? [];
    const featuredNews = newsList[0] ?? null;
    const secondaryNews = newsList.slice(1, 4);

    const hasAbout = Boolean(siteData.about.description || siteData.about.photo);
    const hasCurriculum = Boolean(siteData.curriculum.semesters && siteData.curriculum.semesters.length > 0);
    const hasNews = newsList.length > 0;
    const hasLecturers = lecturersList.length > 0;

    return (
        <PublicLayout>
            <Head>
                <title>{`${siteData.program.fullName} — ${siteData.program.institutionName}`}</title>
                <meta
                    name="description"
                    content={`${siteData.program.fullName} (${siteData.program.shortName}), ${siteData.program.institutionName}. ${siteData.hero.subtitle}`}
                />
            </Head>

            {/* 1. Hero Editorial */}
            <section className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                        <div className={siteData.hero.photo ? 'lg:col-span-7 text-left' : 'lg:col-span-10 text-left'}>
                            <h1 className="h1-hero">
                                <span className="hero-line block">Program Studi IAT</span>
                                <span className="hero-line block">{siteData.program.institutionName}</span>
                            </h1>

                            <p className="hero-line mt-6 text-[1.125rem] md:text-[1.25rem] text-[var(--muted)] max-w-[60ch] leading-[1.65]">
                                {siteData.hero.subtitle}
                            </p>

                            <div className="hero-line mt-10 flex flex-wrap items-center gap-6">
                                <Button href={registerHref}>
                                    {siteData.hero.primaryCtaLabel}
                                </Button>
                                <Button variant="secondary" href="/kurikulum">
                                    {siteData.hero.secondaryCtaLabel}
                                </Button>
                            </div>
                        </div>

                        {siteData.hero.photo && (
                            <div className="lg:col-span-5">
                                <Figure
                                    src={siteData.hero.photo.src}
                                    alt={siteData.hero.photo.alt}
                                    caption={siteData.hero.photo.caption}
                                    ratio="16/10"
                                    priority={true}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* 2. Tentang Program Studi */}
            {hasAbout && (
                <section className="bg-[var(--surface)] section-editorial border-b border-[var(--line)]">
                    <div className="container-editorial">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                            {siteData.about.photo && (
                                <div className="lg:col-span-6">
                                    <Figure
                                        src={siteData.about.photo.src}
                                        alt={siteData.about.photo.alt}
                                        caption={siteData.about.photo.caption}
                                        ratio="4/3"
                                    />
                                </div>
                            )}

                            <div className={siteData.about.photo ? 'lg:col-span-6 text-left' : 'lg:col-span-8 text-left'}>
                                <SectionHeading title={siteData.about.heading} />
                                {siteData.about.description && (
                                    <p className="mt-6 text-[var(--ink)] max-w-[68ch] leading-[1.7]">
                                        {siteData.about.description}
                                    </p>
                                )}
                                <div className="mt-8">
                                    <Button variant="secondary" href="/profil">
                                        {siteData.about.linkLabel}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* 3. Kurikulum Ringkas */}
            {hasCurriculum && siteData.curriculum.semesters && (
                <section className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                    <div className="container-editorial">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--line)]">
                            <SectionHeading
                                title="Mata kuliah"
                                description="Sebaran mata kuliah inti Program Studi IAT per semester."
                            />
                            <Button variant="secondary" href="/kurikulum">
                                Lihat kurikulum
                            </Button>
                        </div>

                        <div className="divide-y divide-[var(--line)]">
                            {siteData.curriculum.semesters.slice(0, 4).map((sem) => (
                                <div
                                    key={sem.semester}
                                    className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline text-left"
                                >
                                    <div className="md:col-span-3 font-serif text-[1.25rem] font-semibold text-[var(--emerald)]">
                                        Semester {sem.semester}
                                    </div>
                                    <div className="md:col-span-7 text-[var(--ink)]">
                                        {sem.courses.map((c) => c.name).join(', ')}
                                    </div>
                                    <div className="md:col-span-2 md:text-right">
                                        <Link href="/kurikulum" className="link text-[0.9375rem] font-medium">
                                            Lihat rincian
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 4. Berita Terbaru (1 besar + 3 baris) */}
            {hasNews && featuredNews && (
                <section className="bg-[var(--surface)] section-editorial border-b border-[var(--line)]">
                    <div className="container-editorial">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[var(--line)]">
                            <SectionHeading title="Berita terbaru" />
                            <Button variant="secondary" href="/berita">
                                Lihat semua berita
                            </Button>
                        </div>

                        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                            {featuredNews.photoUrl && (
                                <div className="lg:col-span-7">
                                    <Link href={`/berita/${featuredNews.slug}`} className="block">
                                        <Figure
                                            src={featuredNews.photoUrl}
                                            alt={featuredNews.title}
                                            ratio="3/2"
                                            hoverZoom={true}
                                        />
                                    </Link>
                                </div>
                            )}

                            <div className={featuredNews.photoUrl ? 'lg:col-span-5 text-left' : 'lg:col-span-8 text-left'}>
                                <p className="text-[0.875rem] text-[var(--muted)]">
                                    {featuredNews.publishedAt}
                                </p>
                                <h3 className="mt-2 text-[1.75rem] leading-[1.2]">
                                    <Link href={`/berita/${featuredNews.slug}`} className="link">
                                        {featuredNews.title}
                                    </Link>
                                </h3>
                                <p className="mt-4 text-[var(--ink)] max-w-[68ch] leading-[1.7]">
                                    {featuredNews.excerpt}
                                </p>
                                <div className="mt-6">
                                    <Button variant="secondary" href={`/berita/${featuredNews.slug}`}>
                                        Baca selengkapnya
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {secondaryNews.length > 0 && (
                            <div className="mt-12 border-t border-[var(--line)] divide-y divide-[var(--line)]">
                                {secondaryNews.map((item) => (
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
                    </div>
                </section>
            )}

            {/* 5. Dosen (4 potret + link) */}
            {hasLecturers && (
                <section className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                    <div className="container-editorial">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[var(--line)]">
                            <SectionHeading title="Dosen" />
                            <Button variant="secondary" href="/dosen">
                                Lihat semua dosen
                            </Button>
                        </div>

                        <div className="pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {lecturersList.slice(0, 4).map((lecturer, idx) => (
                                <article key={lecturer.id ?? idx} className="text-left">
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
                                        <p className="mt-1 text-[0.9375rem] text-[var(--muted)]">
                                            {lecturer.role}
                                        </p>
                                    )}
                                    {lecturer.expertise && (
                                        <p className="mt-1 text-[0.9375rem] text-[var(--ink)]">
                                            {lecturer.expertise}
                                        </p>
                                    )}
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 6. Satu Ajakan Penutup */}
            <section className="bg-[var(--surface)] section-editorial">
                <div className="container-editorial text-left">
                    <h2 className="max-w-[24ch]">{siteData.closingCta.heading}</h2>
                    {siteData.closingCta.description && (
                        <p className="mt-4 text-[var(--muted)] max-w-[68ch] leading-[1.7]">
                            {siteData.closingCta.description}
                        </p>
                    )}
                    <div className="mt-8">
                        <Button href="/kontak">
                            {siteData.closingCta.buttonLabel}
                        </Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
