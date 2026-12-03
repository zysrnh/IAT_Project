import React from 'react';
import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/Public/Button';
import { Figure } from '@/Components/Public/Figure';
import { NewsItem, siteData } from '@/data/site';

interface NewsDetailProps {
    article: NewsItem;
}

export default function NewsDetail({ article }: NewsDetailProps) {
    const paragraphs = (article.content || article.excerpt || '')
        .split(/\r?\n\r?\n/)
        .map((p) => p.trim())
        .filter(Boolean);

    return (
        <PublicLayout>
            <Head>
                <title>{`${article.title} — ${siteData.program.shortName} ${siteData.program.institutionName}`}</title>
                <meta name="description" content={article.excerpt} />
            </Head>

            <article className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial text-left">
                    <div className="mb-8">
                        <Button variant="secondary" href="/berita">
                            Kembali ke berita
                        </Button>
                    </div>

                    <p className="text-[0.875rem] text-[var(--muted)]">
                        {article.publishedAt}
                    </p>
                    <h1 className="mt-3 max-w-[24ch]">{article.title}</h1>

                    {article.photoUrl && (
                        <div className="mt-10 max-w-[900px]">
                            <Figure
                                src={article.photoUrl}
                                alt={article.title}
                                ratio="3/2"
                            />
                        </div>
                    )}

                    <div className="mt-10 space-y-5 max-w-[68ch] text-[var(--ink)] leading-[1.7]">
                        {paragraphs.map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                        ))}
                    </div>
                </div>
            </article>
        </PublicLayout>
    );
}
