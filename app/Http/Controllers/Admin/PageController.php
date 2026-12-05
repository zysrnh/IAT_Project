<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Page;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PageController extends Controller
{
    protected array $defaultPages = [
        [
            'title' => 'Sambutan Ketua Program Studi',
            'slug' => 'sambutan-kaprodi',
            'content' => '<p>Selamat datang di Program Studi Ilmu Al-Qur’an dan Tafsir (IAT) IAI Persis Bandung. Silakan lengkapi sambutan resmi Ketua Program Studi melalui halaman edit ini.</p>',
            'meta_description' => 'Sambutan resmi Ketua Program Studi S1 IAT IAI Persis Bandung.',
            'is_published' => true,
        ],
        [
            'title' => 'Visi, Misi & Tujuan',
            'slug' => 'visi-misi',
            'content' => '<h3>Visi</h3><p>Silakan lengkapi visi Program Studi IAT IAI Persis Bandung.</p><h3>Misi</h3><p>Silakan lengkapi misi Program Studi IAT IAI Persis Bandung.</p>',
            'meta_description' => 'Visi, misi, dan tujuan Program Studi S1 IAT IAI Persis Bandung.',
            'is_published' => true,
        ],
        [
            'title' => 'Struktur Kurikulum & Mata Kuliah',
            'slug' => 'kurikulum',
            'content' => '<p>Silakan lengkapi deskripsi struktur kurikulum Program Studi S1 IAT IAI Persis Bandung.</p>',
            'meta_description' => 'Kurikulum dan sebaran mata kuliah Program Studi S1 IAT.',
            'is_published' => true,
        ],
        [
            'title' => 'Profil & Prospek Karir Lulusan',
            'slug' => 'profil-lulusan',
            'content' => '<p>Silakan lengkapi profil lulusan Program Studi S1 IAT IAI Persis Bandung.</p>',
            'meta_description' => 'Profil lulusan sarjana S1 IAT IAI Persis Bandung.',
            'is_published' => true,
        ],
    ];

    public function index()
    {
        // Auto initialize default pages if table is empty
        if (Page::count() === 0) {
            foreach ($this->defaultPages as $pageData) {
                Page::create($pageData);
            }
        }

        $pages = Page::orderBy('id')->get();
        return view('admin.pages.index', compact('pages'));
    }

    public function edit(Page $page)
    {
        return view('admin.pages.form', compact('page'));
    }

    public function update(Request $request, Page $page)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:pages,slug,' . $page->id,
            'content' => 'required|string',
            'meta_description' => 'nullable|string|max:255',
            'is_published' => 'nullable|boolean',
        ]);

        $validated['is_published'] = $request->has('is_published');
        $validated['slug'] = Str::slug($validated['slug']);

        $page->update($validated);

        return redirect()->route('admin.pages.index')->with('success', 'Halaman ' . $page->title . ' berhasil diperbarui.');
    }
}
