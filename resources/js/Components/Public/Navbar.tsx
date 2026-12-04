import React, { useEffect, useRef, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { createWhatsAppLink, siteData } from '@/data/site';
import { Button } from '@/Components/Public/Button';

export const Navbar: React.FC = () => {
    const { url, props } = usePage();
    const siteSettings = (props as { siteSettings?: Record<string, string> }).siteSettings;

    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [openMobileSub, setOpenMobileSub] = useState<string | null>(null);
    const [hoveredHref, setHoveredHref] = useState<string | null>(null);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [indicator, setIndicator] = useState<{ left: number; width: number; visible: boolean }>({
        left: 0,
        width: 0,
        visible: false,
    });

    const navRef = useRef<HTMLDivElement | null>(null);
    const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

    const isActive = (href: string) => {
        const cleanUrl = url.split('#')[0];
        if (href === '/') return cleanUrl === '/';
        return cleanUrl === href || cleanUrl.startsWith(href + '/');
    };

    const activeHref = siteData.navigation.find((item) => isActive(item.href))?.href ?? null;
    const targetHref = hoveredHref ?? activeHref;

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 24);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!targetHref) {
            setIndicator((prev) => ({ ...prev, visible: false }));
            return;
        }
        const el = linkRefs.current[targetHref];
        if (el) {
            setIndicator({
                left: el.offsetLeft,
                width: el.offsetWidth,
                visible: true,
            });
        }
    }, [targetHref, url]);

    useEffect(() => {
        setIsMobileOpen(false);
        setOpenDropdown(null);
    }, [url]);

    const waLink = createWhatsAppLink(
        siteData.contact.whatsappDefaultMessage,
        siteSettings?.whatsapp_number
    );
    const registerHref = siteData.contact.registrationUrl ?? waLink ?? '/kontak';

    return (
        <header
            className={`sticky top-0 z-40 w-full bg-[var(--paper)] transition-[height,border-color] duration-200 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                isScrolled ? 'h-[60px] border-b border-[var(--line)]' : 'h-[72px] border-b border-[var(--line)]'
            }`}
        >
            <div className="container-editorial h-full flex items-center justify-between gap-6">
                {/* Identitas Kiri */}
                <Link href="/" className="flex items-center gap-3 shrink-0 group">
                    {siteData.program.logoUrl && (
                        <img
                            src={siteData.program.logoUrl}
                            alt={siteData.program.logoAlt}
                            className="h-9 w-auto object-contain"
                        />
                    )}
                    <div className="text-left leading-tight">
                        <span className="block font-serif font-semibold text-[1.125rem] text-[var(--emerald)]">
                            {siteData.program.shortName}
                        </span>
                        <span className="block text-[0.875rem] text-[var(--muted)]">
                            {siteData.program.institutionName}
                        </span>
                    </div>
                </Link>

                {/* Navigasi Desktop */}
                <div className="hidden lg:flex items-center gap-8">
                    <nav
                        ref={navRef}
                        aria-label="Navigasi utama"
                        className="relative flex items-center gap-7"
                        onMouseLeave={() => {
                            setHoveredHref(null);
                            setOpenDropdown(null);
                        }}
                    >
                        {siteData.navigation.map((item) => {
                            const active = isActive(item.href);
                            const hasSubmenu = Boolean(item.submenu && item.submenu.length > 0);
                            const isSubOpen = openDropdown === item.href;

                            return (
                                <div
                                    key={item.href}
                                    className="relative"
                                    onMouseEnter={() => {
                                        setHoveredHref(item.href);
                                        setOpenDropdown(hasSubmenu ? item.href : null);
                                    }}
                                >
                                    <Link
                                        href={item.href}
                                        ref={(el) => {
                                            linkRefs.current[item.href] = el as HTMLAnchorElement | null;
                                        }}
                                        className={`inline-flex items-center gap-1.5 py-2 text-[1rem] font-medium transition-colors duration-150 ${
                                            active
                                                ? 'text-[var(--emerald)]'
                                                : 'text-[var(--ink)] hover:text-[var(--emerald)]'
                                        }`}
                                    >
                                        <span>{item.label}</span>
                                        {hasSubmenu && (
                                            <svg
                                                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                                                    isSubOpen ? 'rotate-180' : ''
                                                }`}
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={1.5}
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
                                            </svg>
                                        )}
                                    </Link>

                                    {hasSubmenu && isSubOpen && item.submenu && (
                                        <div className="absolute left-0 top-full pt-2 z-50 min-w-[230px]">
                                            <div className="bg-[var(--paper)] border border-[var(--line)] py-2">
                                                {item.submenu.map((sub) => (
                                                    <Link
                                                        key={sub.href}
                                                        href={sub.href}
                                                        onClick={() => setOpenDropdown(null)}
                                                        className="block px-4 py-2.5 text-[0.9375rem] text-[var(--ink)] hover:text-[var(--emerald)] hover:bg-[var(--surface)] transition-colors duration-150"
                                                    >
                                                        {sub.label}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        <span
                            aria-hidden="true"
                            className="absolute bottom-0 h-[2px] bg-[var(--brass)] transition-all duration-200 ease-[cubic-bezier(0.2,0.7,0.2,1)] pointer-events-none"
                            style={{
                                left: `${indicator.left}px`,
                                width: `${indicator.width}px`,
                                opacity: indicator.visible ? 1 : 0,
                            }}
                        />
                    </nav>

                    <Button href={registerHref} className="!py-2.5 !px-5 text-[0.9375rem]">
                        Daftar
                    </Button>
                </div>

                {/* Tombol Menu Mobile */}
                <button
                    type="button"
                    aria-label={isMobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                    aria-expanded={isMobileOpen}
                    onClick={() => setIsMobileOpen((prev) => !prev)}
                    className="lg:hidden p-2 text-[var(--emerald)] cursor-pointer"
                >
                    {isMobileOpen ? (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Panel Menu Mobile Penuh Layar */}
            {isMobileOpen && (
                <div
                    className={`lg:hidden fixed inset-x-0 bottom-0 z-50 bg-[var(--paper)] border-t border-[var(--line)] mobile-menu-panel overflow-y-auto ${
                        isScrolled ? 'top-[60px]' : 'top-[72px]'
                    }`}
                >
                    <nav aria-label="Navigasi mobile" className="container-editorial py-8 flex flex-col">
                        {siteData.navigation.map((item, idx) => {
                            const active = isActive(item.href);
                            const hasSubmenu = Boolean(item.submenu && item.submenu.length > 0);
                            const isSubExpanded = openMobileSub === item.href;

                            return (
                                <div
                                    key={item.href}
                                    style={{ animationDelay: `${idx * 45}ms` }}
                                    className="mobile-menu-item border-b border-[var(--line)]"
                                >
                                    <div className="flex items-center justify-between">
                                        <Link
                                            href={item.href}
                                            className={`py-4 font-serif text-[1.375rem] font-semibold flex-1 ${
                                                active ? 'text-[var(--emerald)]' : 'text-[var(--ink)]'
                                            }`}
                                        >
                                            <span className={active ? 'border-b-2 border-[var(--brass)] pb-1' : ''}>
                                                {item.label}
                                            </span>
                                        </Link>

                                        {hasSubmenu && (
                                            <button
                                                type="button"
                                                aria-label={`Buka submenu ${item.label}`}
                                                onClick={() => setOpenMobileSub(isSubExpanded ? null : item.href)}
                                                className="p-3 text-[var(--emerald)] cursor-pointer"
                                            >
                                                <svg
                                                    className={`w-4 h-4 transition-transform duration-150 ${
                                                        isSubExpanded ? 'rotate-180' : ''
                                                    }`}
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                    strokeWidth={1.5}
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
                                                </svg>
                                            </button>
                                        )}
                                    </div>

                                    {hasSubmenu && isSubExpanded && item.submenu && (
                                        <div className="pb-4 pl-4 space-y-2 border-l border-[var(--line)] ml-1 mb-2">
                                            {item.submenu.map((sub) => (
                                                <Link
                                                    key={sub.href}
                                                    href={sub.href}
                                                    className="block py-1.5 text-[1rem] text-[var(--muted)] hover:text-[var(--emerald)]"
                                                >
                                                    {sub.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        <div
                            style={{ animationDelay: `${siteData.navigation.length * 45}ms` }}
                            className="mobile-menu-item pt-8"
                        >
                            <Button href={registerHref} className="w-full">
                                Daftar sekarang
                            </Button>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};
