/**
 * Pusat Data Tunggal Website Program Studi IAT
 * Fakultas Ushuluddin, IAI Persis Bandung
 *
 * Aturan DESIGN.md:
 * - Dilarang mengarang data.
 * - Nilai yang belum diketahui diisi null (atau [] untuk daftar kosong).
 * - Bagian UI yang datanya null tidak dirender.
 */

export interface SubNavItem {
    label: string;
    href: string;
}

export interface NavItem {
    label: string;
    href: string;
    submenu?: SubNavItem[];
}

export interface PhotoData {
    src: string;
    alt: string;
    caption: string | null;
}

export interface CourseItem {
    code: string;
    name: string;
    credits: number;
}

export interface SemesterCurriculum {
    semester: number;
    label: string;
    courses: CourseItem[];
}

export interface LecturerItem {
    id?: number | string;
    name: string;
    nidn: string | null;
    role: string | null;
    expertise: string | null;
    photoUrl: string | null;
}

export interface NewsItem {
    id: string;
    slug: string;
    title: string;
    publishedAt: string;
    excerpt: string;
    content: string | null;
    photoUrl: string | null;
}

export interface FaqItem {
    question: string;
    answer: string;
}

export interface LegalRecord {
    label: string;
    value: string;
}

export interface SiteData {
    program: {
        shortName: string;
        fullName: string;
        degree: string;
        facultyName: string | null;
        institutionName: string;
        logoUrl: string | null;
        logoAlt: string;
    };
    contact: {
        address: string | null;
        phone: string | null;
        whatsappNumber: string | null;
        whatsappDefaultMessage: string;
        email: string | null;
        officeHours: string | null;
        mapEmbedUrl: string | null;
        registrationUrl: string | null;
    };
    navigation: NavItem[];
    portalLinks: NavItem[] | null;
    hero: {
        title: string;
        subtitle: string;
        primaryCtaLabel: string;
        secondaryCtaLabel: string;
        photo: PhotoData | null;
    };
    about: {
        heading: string;
        description: string | null;
        photo: PhotoData | null;
        linkLabel: string;
    };
    profile: {
        title: string;
        intro: string | null;
        headOfProgram: {
            name: string | null;
            title: string | null;
            photoUrl: string | null;
            quote: string | null;
            speech: string[] | null;
        };
        vision: string | null;
        mission: string[] | null;
        legalities: LegalRecord[] | null;
    };
    curriculum: {
        title: string;
        summary: {
            totalCredits: number | null;
            studyDuration: string | null;
            degreeTitle: string | null;
        };
        semesters: SemesterCurriculum[] | null;
        graduateProfiles: string[] | null;
    };
    lecturers: LecturerItem[] | null;
    news: NewsItem[] | null;
    faqs: FaqItem[] | null;
    closingCta: {
        heading: string;
        description: string | null;
        buttonLabel: string;
    };
}

export function normalizeWhatsAppNumber(raw?: string | null): string | null {
    const digits = (raw ?? '').replace(/\D/g, '');
    if (!digits) return null;
    if (digits.startsWith('0')) return `62${digits.slice(1)}`;
    if (digits.startsWith('8')) return `62${digits}`;
    return digits;
}

export function createWhatsAppLink(message: string, customNumber?: string | null): string | null {
    const normalized = normalizeWhatsAppNumber(customNumber ?? siteData.contact.whatsappNumber);
    if (!normalized) return null;
    return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export const siteData: SiteData = {
    program: {
        shortName: 'IAT',
        fullName: 'Program Studi Ilmu Al-Qur’an dan Tafsir',
        degree: 'Sarjana (S1)',
        facultyName: null,
        institutionName: 'IAI Persis Bandung',
        logoUrl: '/images/logo_kampus.png',
        logoAlt: 'Logo Program Studi IAT IAI Persis Bandung',
    },
    contact: {
        address: 'Jl. Ciganitri No. 2, Cipagalo, Kec. Bojongsoang, Kabupaten Bandung, Jawa Barat 40287',
        phone: null,
        whatsappNumber: null,
        whatsappDefaultMessage: 'Halo Admin Program Studi IAT IAI Persis Bandung, saya ingin menanyakan informasi pendaftaran mahasiswa baru.',
        email: null,
        officeHours: 'Senin sampai Jumat, pukul 08.00 sampai 16.00 WIB',
        mapEmbedUrl: null,
        registrationUrl: null,
    },
    navigation: [
        { label: 'Beranda', href: '/' },
        {
            label: 'Profil',
            href: '/profil',
            submenu: [
                { label: 'Mengenal IAT', href: '/profil' },
                { label: 'Sambutan ketua prodi', href: '/profil#sambutan' },
                { label: 'Visi dan misi', href: '/profil#visi-misi' },
                { label: 'Legalitas dan akreditasi', href: '/profil#legalitas' },
            ],
        },
        {
            label: 'Kurikulum',
            href: '/kurikulum',
            submenu: [
                { label: 'Mata kuliah', href: '/kurikulum#mata-kuliah' },
                { label: 'Profil lulusan', href: '/kurikulum#profil-lulusan' },
            ],
        },
        { label: 'Dosen', href: '/dosen' },
        { label: 'Berita', href: '/berita' },
        { label: 'Kontak', href: '/kontak' },
    ],
    portalLinks: null,
    hero: {
        title: 'Program Studi IAT IAI Persis Bandung',
        subtitle: 'Mempelajari ulumul Qur’an, metodologi tafsir klasik dan kontemporer, serta pengkajian teks keislaman secara ilmiah.',
        primaryCtaLabel: 'Daftar sekarang',
        secondaryCtaLabel: 'Lihat kurikulum',
        photo: null,
    },
    about: {
        heading: 'Tentang program studi',
        description: null,
        photo: null,
        linkLabel: 'Selengkapnya tentang profil',
    },
    profile: {
        title: 'Profil Program Studi IAT',
        intro: 'Informasi mengenai arah keilmuan, pimpinan, visi, misi, dan legalitas Program Studi Ilmu Al-Qur’an dan Tafsir di IAI Persis Bandung.',
        headOfProgram: {
            name: null,
            title: null,
            photoUrl: null,
            quote: null,
            speech: null,
        },
        vision: null,
        mission: null,
        legalities: null,
    },
    curriculum: {
        title: 'Kurikulum',
        summary: {
            totalCredits: null,
            studyDuration: null,
            degreeTitle: null,
        },
        semesters: null,
        graduateProfiles: null,
    },
    lecturers: null,
    news: null,
    faqs: null,
    closingCta: {
        heading: 'Informasi pendaftaran mahasiswa baru',
        description: 'Hubungi sekretariat program studi untuk memperoleh jadwal penerimaan dan persyaratan pendaftaran.',
        buttonLabel: 'Hubungi kami',
    },
};
