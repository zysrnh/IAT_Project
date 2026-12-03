<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $siteSettings = [];
        try {
            $siteSettings = \App\Models\SiteSetting::pluck('value', 'key')->toArray();
        } catch (\Throwable $e) {
            // Abaikan jika tabel site_settings belum dimigrasi
        }

        $portalLinks = [];
        try {
            $portalLinks = \App\Models\QuickLink::where('is_active', true)
                ->orderBy('order')
                ->get(['title', 'url'])
                ->filter(function ($q) {
                    $haystack = strtolower($q->title . ' ' . $q->url);
                    return !str_contains($haystack, 'piaud');
                })
                ->map(fn ($q) => [
                    'label' => $q->title,
                    'href' => $q->url,
                ])
                ->values()
                ->all();
        } catch (\Throwable $e) {
            // Abaikan jika tabel quick_links belum dimigrasi
        }

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'siteSettings' => $siteSettings,
            'portalLinks' => $portalLinks,
        ];
    }
}
