import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import { Button } from '@/Components/Public/Button';

export const ContactForm: React.FC = () => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState<{ name?: string; phone?: string; message?: string }>({});
    const [isSending, setIsSending] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validate = (): boolean => {
        const nextErrors: { name?: string; phone?: string; message?: string } = {};

        if (!name.trim()) {
            nextErrors.name = 'Nama lengkap wajib diisi.';
        }

        const cleanedPhone = phone.replace(/[\s\-+]/g, '');
        if (!cleanedPhone) {
            nextErrors.phone = 'Nomor WhatsApp wajib diisi.';
        } else if (!/^\d+$/.test(cleanedPhone)) {
            nextErrors.phone = 'Nomor WhatsApp harus berisi angka.';
        }

        if (!message.trim()) {
            nextErrors.message = 'Pesan atau pertanyaan wajib diisi.';
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setIsSending(true);
        router.post(
            '/kontak',
            {
                name: name.trim(),
                phone: phone.trim(),
                interest: 'Informasi Program Studi IAT',
                message: message.trim(),
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setIsSubmitted(true);
                    setIsSending(false);
                    setName('');
                    setPhone('');
                    setMessage('');
                    setErrors({});
                },
                onError: () => {
                    setIsSending(false);
                },
            }
        );
    };

    if (isSubmitted) {
        return (
            <div className="border-t border-b border-[var(--line)] py-8 space-y-4">
                <h3>Pesan berhasil dikirim</h3>
                <p className="text-[var(--muted)] max-w-[68ch]">
                    Terima kasih. Sekretariat Program Studi IAT IAI Persis Bandung akan menindaklanjuti pesan Anda.
                </p>
                <div>
                    <Button variant="secondary" onClick={() => setIsSubmitted(false)}>
                        Kirim pesan lain
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-8 max-w-[640px]">
            <div className="group">
                <label
                    htmlFor="contact-name"
                    className="block text-[0.875rem] font-medium text-[var(--muted)] transition-transform duration-200 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-focus-within:-translate-y-0.5 group-focus-within:text-[var(--brass-text)]"
                >
                    Nama lengkap
                </label>
                <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tulis nama lengkap Anda"
                    className="input-editorial"
                    aria-invalid={Boolean(errors.name)}
                />
                {errors.name && (
                    <p className="mt-2 text-[0.875rem] text-[var(--brass-text)]">{errors.name}</p>
                )}
            </div>

            <div className="group">
                <label
                    htmlFor="contact-phone"
                    className="block text-[0.875rem] font-medium text-[var(--muted)] transition-transform duration-200 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-focus-within:-translate-y-0.5 group-focus-within:text-[var(--brass-text)]"
                >
                    Nomor WhatsApp
                </label>
                <input
                    id="contact-phone"
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="input-editorial"
                    aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && (
                    <p className="mt-2 text-[0.875rem] text-[var(--brass-text)]">{errors.phone}</p>
                )}
            </div>

            <div className="group">
                <label
                    htmlFor="contact-message"
                    className="block text-[0.875rem] font-medium text-[var(--muted)] transition-transform duration-200 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-focus-within:-translate-y-0.5 group-focus-within:text-[var(--brass-text)]"
                >
                    Pesan atau pertanyaan
                </label>
                <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan pertanyaan mengenai pendaftaran, kurikulum, atau informasi prodi"
                    className="input-editorial resize-y"
                    aria-invalid={Boolean(errors.message)}
                />
                {errors.message && (
                    <p className="mt-2 text-[0.875rem] text-[var(--brass-text)]">{errors.message}</p>
                )}
            </div>

            <div>
                <Button type="submit" disabled={isSending}>
                    {isSending ? 'Mengirim pesan...' : 'Kirim pesan'}
                </Button>
            </div>
        </form>
    );
};
