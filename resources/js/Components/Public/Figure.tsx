import React, { useEffect, useRef, useState } from 'react';

interface FigureProps {
    src: string | null | undefined;
    alt: string;
    caption?: string | null;
    ratio?: '16/10' | '4/5' | '3/2' | '4/3';
    priority?: boolean;
    hoverZoom?: boolean;
    reveal?: boolean;
    className?: string;
}

export const Figure: React.FC<FigureProps> = ({
    src,
    alt,
    caption,
    ratio = '3/2',
    priority = false,
    hoverZoom = false,
    reveal = true,
    className = '',
}) => {
    const [failed, setFailed] = useState(false);
    const [isVisible, setIsVisible] = useState(!reveal || priority);
    const figRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (!reveal || priority || isVisible) return;
        const el = figRef.current;
        if (!el || typeof IntersectionObserver === 'undefined') {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.disconnect();
                    }
                });
            },
            { threshold: 0.12 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [reveal, priority, isVisible]);

    if (!src || failed) {
        return null;
    }

    const revealClass = priority
        ? 'hero-photo'
        : reveal
            ? `photo-reveal ${isVisible ? 'is-visible' : ''}`
            : '';

    return (
        <figure ref={figRef} className={`m-0 ${className}`.trim()}>
            <div
                className={`${hoverZoom ? 'photo-wrap' : 'overflow-hidden'} ${revealClass} w-full rounded-none bg-[var(--surface)]`.trim()}
                style={{ aspectRatio: ratio }}
            >
                <img
                    src={src}
                    alt={alt}
                    loading={priority ? 'eager' : 'lazy'}
                    decoding={priority ? 'sync' : 'async'}
                    onError={() => setFailed(true)}
                    className="w-full h-full object-cover rounded-none block"
                />
            </div>
            {caption && (
                <figcaption className="mt-2.5 text-[0.875rem] leading-[1.5] text-[var(--muted)] text-left">
                    {caption}
                </figcaption>
            )}
        </figure>
    );
};
