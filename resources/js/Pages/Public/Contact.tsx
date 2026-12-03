import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Accordion } from '@/Components/Public/Accordion';
import { ContactForm } from '@/Components/Public/ContactForm';
import { SectionHeading } from '@/Components/Public/SectionHeading';
import { createWhatsAppLink, normalizeWhatsAppNumber, siteData } from '@/data/site';

export default function Contact() {
    const { props } = usePage();
    const siteSettings = (props as { siteSettings?: Record<string, string> }).siteSettings;

    const address = siteSettings?.campus_address || siteData.contact.address;
    const phone = siteSettings?.phone || siteData.contact.phone;
    const email = siteSettings?.email || siteData.contact.email;
    const officeHours = siteSettings?.office_hours || siteData.contact.officeHours;
    const waNumber = normalizeWhatsAppNumber(siteSettings?.whatsapp_number ?? siteData.contact.whatsappNumber);
    const waLink = createWhatsAppLink(siteData.contact.whatsappDefaultMessage, waNumber);
    const faqs = siteData.faqs ?? [];

    return (
        <PublicLayout>
            <Head>
                <title>{`Hubungi kami — ${siteData.program.fullName} ${siteData.program.institutionName}`}</title>
                <meta
                    name="description"
                    content={`Alamat, jam layanan, dan formulir pesan ${siteData.program.fullName} ${siteData.program.institutionName}.`}
                />
            </Head>

            {/* Judul Halaman */}
            <section className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial text-left">
                    <h1>Hubungi kami</h1>
                    <div className="mt-4 w-16 h-[2px] bg-[var(--brass)]" aria-hidden="true" />
                    <p className="mt-6 text-[var(--muted)] max-w-[68ch] leading-[1.7]">
                        Sekretariat {siteData.program.fullName}, {siteData.program.institutionName}.
                    </p>
                </div>
            </section>

            {/* Informasi Kontak (Daftar Teks) + Form Pesan */}
            <section className="bg-[var(--surface)] section-editorial border-b border-[var(--line)]">
                <div className="container-editorial">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        <div className="lg:col-span-5 text-left space-y-8">
                            <SectionHeading title="Informasi layanan" />

                            <dl className="border-t border-[var(--line)] divide-y divide-[var(--line)]">
                                {address && (
                                    <div className="py-4">
                                        <dt className="text-[0.875rem] text-[var(--muted)]">Alamat</dt>
                                        <dd className="mt-1 text-[var(--ink)] leading-[1.7]">{address}</dd>
                                    </div>
                                )}

                                {phone && (
                                    <div className="py-4">
                                        <dt className="text-[0.875rem] text-[var(--muted)]">Telepon</dt>
                                        <dd className="mt-1 text-[var(--ink)]">{phone}</dd>
                                    </div>
                                )}

                                {waLink && waNumber && (
                                    <div className="py-4">
                                        <dt className="text-[0.875rem] text-[var(--muted)]">WhatsApp</dt>
                                        <dd className="mt-1">
                                            <a
                                                href={waLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="link font-medium"
                                            >
                                                Tanya lewat WhatsApp (+{waNumber})
                                            </a>
                                        </dd>
                                    </div>
                                )}

                                {email && (
                                    <div className="py-4">
                                        <dt className="text-[0.875rem] text-[var(--muted)]">Email</dt>
                                        <dd className="mt-1">
                                            <a href={`mailto:${email}`} className="link font-medium">
                                                {email}
                                            </a>
                                        </dd>
                                    </div>
                                )}

                                {officeHours && (
                                    <div className="py-4">
                                        <dt className="text-[0.875rem] text-[var(--muted)]">Jam layanan</dt>
                                        <dd className="mt-1 text-[var(--ink)]">{officeHours}</dd>
                                    </div>
                                )}
                            </dl>
                        </div>

                        <div className="lg:col-span-7 text-left space-y-8">
                            <SectionHeading title="Kirim pesan" />
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* Peta (hanya jika URL tersedia di site.ts) */}
            {siteData.contact.mapEmbedUrl && (
                <section className="bg-[var(--paper)] section-editorial border-b border-[var(--line)]">
                    <div className="container-editorial text-left">
                        <SectionHeading title="Lokasi kampus" className="mb-8" />
                        <div className="w-full overflow-hidden border border-[var(--line)]">
                            <iframe
                                src={siteData.contact.mapEmbedUrl}
                                title={`Peta lokasi ${siteData.program.institutionName}`}
                                className="w-full h-[380px] border-0 block"
                                loading="lazy"
                            />
                        </div>
                    </div>
                </section>
            )}

            {/* FAQ Full Width Accordion (hanya jika data tersedia) */}
            {faqs.length > 0 && (
                <section className="bg-[var(--paper)] section-editorial">
                    <div className="container-editorial text-left">
                        <SectionHeading title="Pertanyaan yang sering diajukan" className="mb-8" />
                        <Accordion items={faqs} />
                    </div>
                </section>
            )}
        </PublicLayout>
    );
}
