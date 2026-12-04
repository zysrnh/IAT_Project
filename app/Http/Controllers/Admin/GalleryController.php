<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Models\Gallery;
use App\Models\GalleryCategory;
use App\Support\MediaStorage;
use Illuminate\Http\Request;

class GalleryController extends Controller
{
    public function index()
    {
        $galleries = Gallery::with('category')->orderBy('order')->latest()->paginate(12);
        $categories = GalleryCategory::orderBy('name')->get();
        $banners = Banner::orderBy('order')->get();

        return view('admin.gallery.index', compact('galleries', 'categories', 'banners'));
    }

    public function storeGallery(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'gallery_category_id' => 'nullable|exists:gallery_categories,id',
            'photo' => MediaStorage::imageValidationRule(true, 5120),
            'date' => 'nullable|string|max:100',
            'description' => 'nullable|string',
            'order' => 'nullable|integer',
        ]);

        if ($request->hasFile('photo')) {
            $validated['photo_url'] = MediaStorage::store($request->file('photo'), 'galleries');
        }

        $validated['order'] = $validated['order'] ?? 0;
        unset($validated['photo']);

        Gallery::create($validated);

        return redirect()->route('admin.gallery.index')->with('success', 'Foto galeri berhasil diunggah.');
    }

    public function destroyGallery(Gallery $gallery)
    {
        MediaStorage::delete($gallery->photo_url);

        $gallery->delete();

        return redirect()->route('admin.gallery.index')->with('success', 'Foto galeri berhasil dihapus.');
    }

    public function storeBanner(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'link_url' => 'nullable|string|max:255',
            'button_text' => 'nullable|string|max:50',
            'photo' => MediaStorage::imageValidationRule(true, 5120),
            'order' => 'nullable|integer',
            'is_active' => 'nullable|boolean',
        ]);

        if ($request->hasFile('photo')) {
            $validated['photo_url'] = MediaStorage::store($request->file('photo'), 'banners');
        }

        $validated['is_active'] = $request->has('is_active');
        $validated['order'] = $validated['order'] ?? 0;
        unset($validated['photo']);

        Banner::create($validated);

        return redirect()->route('admin.gallery.index', ['tab' => 'banners'])->with('success', 'Banner slider berhasil ditambahkan.');
    }

    public function destroyBanner(Banner $banner)
    {
        MediaStorage::delete($banner->photo_url);

        $banner->delete();

        return redirect()->route('admin.gallery.index', ['tab' => 'banners'])->with('success', 'Banner slider berhasil dihapus.');
    }
}
