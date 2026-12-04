<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class MediaStorage
{
    /**
     * Aturan validasi gambar berbasis ekstensi agar tidak crash saat ekstensi php_fileinfo nonaktif.
     */
    public static function imageValidationRule(bool $required = false, int $maxKb = 5120): array
    {
        return [
            $required ? 'required' : 'nullable',
            'file',
            "max:{$maxKb}",
            function (string $attribute, mixed $value, \Closure $fail) {
                if (!$value instanceof UploadedFile) {
                    return;
                }
                $ext = strtolower($value->getClientOriginalExtension() ?: pathinfo($value->getClientOriginalName(), PATHINFO_EXTENSION));
                $allowed = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg'];
                if (!in_array($ext, $allowed, true)) {
                    $fail('Berkas harus berupa gambar dengan format JPG, JPEG, PNG, WebP, GIF, atau SVG.');
                }
            },
        ];
    }

    /**
     * Simpan file upload ke folder publik /media/{folder} tanpa bergantung pada symlink storage.
     */
    public static function store(UploadedFile $file, string $folder): string
    {
        $folder = trim($folder, '/\\');
        $rawExt = $file->getClientOriginalExtension() ?: pathinfo($file->getClientOriginalName(), PATHINFO_EXTENSION);
        $extension = strtolower($rawExt ?: 'jpg');
        $filename = Str::random(40) . '.' . $extension;

        $publicDir = public_path('media' . DIRECTORY_SEPARATOR . $folder);
        if (!File::isDirectory($publicDir)) {
            File::makeDirectory($publicDir, 0755, true, true);
        }

        $file->move($publicDir, $filename);
        $sourcePath = $publicDir . DIRECTORY_SEPARATOR . $filename;

        // Sinkronkan juga ke root web cPanel (base_path/media, Uploads/media, & parent web root jika index.php ada di sana)
        $extraRoots = [base_path('media')];
        if (File::isDirectory(base_path('Uploads'))) {
            $extraRoots[] = base_path('Uploads' . DIRECTORY_SEPARATOR . 'media');
        }
        $parentRoot = dirname(base_path());
        $hasParentWebRoot = $parentRoot !== base_path() && (
            is_file($parentRoot . DIRECTORY_SEPARATOR . 'index.php')
            || is_file($parentRoot . DIRECTORY_SEPARATOR . '.htaccess')
            || strtolower(basename(base_path())) === 'uploads'
        );
        if ($hasParentWebRoot) {
            $extraRoots[] = $parentRoot . DIRECTORY_SEPARATOR . 'media';
        }

        foreach ($extraRoots as $root) {
            $destDir = $root . DIRECTORY_SEPARATOR . $folder;
            if (realpath($destDir) === realpath($publicDir)) {
                continue;
            }
            if (!File::isDirectory($destDir)) {
                File::makeDirectory($destDir, 0755, true, true);
            }
            @File::copy($sourcePath, $destDir . DIRECTORY_SEPARATOR . $filename);
        }

        return '/media/' . $folder . '/' . $filename;
    }

    /**
     * Hapus file media lama baik dari /media/ maupun sisa /storage/.
     */
    public static function delete(?string $url): void
    {
        if (empty($url)) {
            return;
        }

        if (str_starts_with($url, '/media/')) {
            $relative = ltrim(substr($url, strlen('/media/')), '/');
            $candidates = [
                public_path('media' . DIRECTORY_SEPARATOR . $relative),
                base_path('media' . DIRECTORY_SEPARATOR . $relative),
                base_path('Uploads' . DIRECTORY_SEPARATOR . 'media' . DIRECTORY_SEPARATOR . $relative),
            ];
            $parentRoot = dirname(base_path());
            $hasParentWebRoot = $parentRoot !== base_path() && (
                is_file($parentRoot . DIRECTORY_SEPARATOR . 'index.php')
                || is_file($parentRoot . DIRECTORY_SEPARATOR . '.htaccess')
                || strtolower(basename(base_path())) === 'uploads'
            );
            if ($hasParentWebRoot) {
                $candidates[] = $parentRoot . DIRECTORY_SEPARATOR . 'media' . DIRECTORY_SEPARATOR . $relative;
            }
            foreach ($candidates as $path) {
                if (is_file($path)) {
                    @unlink($path);
                }
            }
            return;
        }

        if (str_starts_with($url, '/storage/')) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $url));
        }
    }
}
