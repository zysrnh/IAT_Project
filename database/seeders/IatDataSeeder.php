<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\SiteSetting;
use App\Models\Category;
use App\Models\GalleryCategory;
use App\Models\QuickLink;

class IatDataSeeder extends Seeder
{
    public function run(): void
    {
        // Hapus data seed legacy PIAUD agar tidak tampil di IAT
        \App\Models\Lecturer::where('photo_url', 'like', '%/images/piaud/%')->delete();
        \App\Models\Article::where('photo_url', 'like', '%/images/piaud/%')->delete();
        \App\Models\Gallery::where('photo_url', 'like', '%/images/piaud/%')->delete();
        QuickLink::where('url', 'like', '%piaud%')->orWhere('title', 'like', '%PIAUD%')->delete();

        // 1. Akun Pengguna Berdasarkan Peran & Jabatan Kampus
        $users = [
            [
                'name' => 'Superadmin Developer',
                'email' => 'dev@iat.iaipibandung.ac.id',
                'password' => Hash::make('admin123'),
                'role' => 'dev',
            ],
            [
                'name' => 'Ketua Program Studi IAT',
                'email' => 'kaprodi@iat.iaipibandung.ac.id',
                'password' => Hash::make('admin123'),
                'role' => 'admin',
            ],
            [
                'name' => 'Staf Akademik & TU IAT',
                'email' => 'tu@iat.iaipibandung.ac.id',
                'password' => Hash::make('admin123'),
                'role' => 'admin',
            ],
            [
                'name' => 'Admin Konten & Humas',
                'email' => 'admin@iat.iaipibandung.ac.id',
                'password' => Hash::make('admin123'),
                'role' => 'admin',
            ],
        ];

        foreach ($users as $userData) {
            User::updateOrCreate(
                ['email' => $userData['email']],
                $userData
            );
        }

        // 2. Site Settings Program Studi S1 Ilmu Al-Qur'an dan Tafsir (IAT)
        $settings = [
            'institution_name' => 'IAI Persis Bandung',
            'faculty_name' => 'Fakultas Ushuluddin',
            'program_name' => 'Ilmu Al-Qur\'an dan Tafsir (IAT)',
            'program_degree' => 'Jenjang Sarjana (S1)',
            'phone' => '(022) 8752-1234',
            'whatsapp_number' => '628119081122',
            'email' => 'iat@iaipibandung.ac.id',
            'campus_address' => 'Jl. Ciganitri No. 2, Cipagalo, Kec. Bojongsoang, Kabupaten Bandung, Jawa Barat 40287',
            'office_hours' => 'Senin – Jumat, 08.00 – 16.00 WIB',
            'accreditation_status' => 'Terakreditasi',
            'accreditation_institution' => 'BAN-PT',
            'accreditation_valid_until' => '-',
            'instagram_url' => 'https://instagram.com/iat_iaipersis',
            'youtube_url' => 'https://youtube.com/@iatiaipersis',
            'facebook_url' => 'https://facebook.com/iat.iaipersis',
            'footer_cta_title' => 'Informasi Resmi Program Studi',
            'footer_cta_description' => 'Hubungi pengelola prodi untuk mendapatkan informasi akademik, dokumen, dan layanan resmi Program Studi S1 Ilmu Al-Qur\'an dan Tafsir.',
            'footer_copyright' => 'Program Studi S1 IAT IAI Persis Bandung',
        ];

        foreach ($settings as $key => $value) {
            SiteSetting::updateOrCreate(['key' => $key], ['value' => $value, 'group' => 'general']);
        }

        // 3. Categories
        $categories = [
            'Akademik' => 'akademik',
            'Kegiatan' => 'kegiatan',
            'Prestasi' => 'prestasi',
            'Kajian Tafsir' => 'kajian-tafsir',
        ];

        foreach ($categories as $name => $slug) {
            Category::updateOrCreate(['slug' => $slug], ['name' => $name]);
        }

        // 4. Gallery Categories
        $galCategories = [
            'Kajian Al-Qur\'an' => 'kajian-al-quran',
            'Seminar Ilmiah' => 'seminar-ilmiah',
            'Tahfizh & Qira\'at' => 'tahfizh-qiraat',
            'Pengabdian Masyarakat' => 'pengabdian-masyarakat',
        ];

        foreach ($galCategories as $name => $slug) {
            GalleryCategory::updateOrCreate(['slug' => $slug], ['name' => $name]);
        }

        // 5. Quick Links
        $quickLinks = [
            [
                'title' => 'IAI Persis Bandung',
                'url' => 'https://iaipibandung.ac.id',
                'logo_url' => '/images/logo_kampus.png',
                'show_title' => false,
                'order' => 1,
                'is_active' => true,
            ],
            [
                'title' => 'Portal Jurnal IAI Persis',
                'url' => 'https://journal.iaipibandung.ac.id',
                'logo_url' => null,
                'show_title' => true,
                'order' => 2,
                'is_active' => true,
            ],
            [
                'title' => 'SIAKAD Kampus',
                'url' => 'https://siakad.iaipibandung.ac.id',
                'logo_url' => null,
                'show_title' => true,
                'order' => 3,
                'is_active' => true,
            ],
            [
                'title' => 'E-Library Kampus',
                'url' => 'https://iaipibandung.ac.id',
                'logo_url' => null,
                'show_title' => true,
                'order' => 4,
                'is_active' => true,
            ],
            [
                'title' => 'PMB Online',
                'url' => 'https://pmb.iaipibandung.ac.id',
                'logo_url' => null,
                'show_title' => true,
                'order' => 5,
                'is_active' => true,
            ],
        ];

        foreach ($quickLinks as $ql) {
            QuickLink::updateOrCreate(['title' => $ql['title']], $ql);
        }
    }
}
