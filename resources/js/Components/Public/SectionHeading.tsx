import React from 'react';

interface SectionHeadingProps {
    title: string;
    description?: string | null;
    className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
    title,
    description,
    className = '',
}) => {
    return (
        <div className={`text-left max-w-[68ch] ${className}`.trim()}>
            <h2>{title}</h2>
            {description && (
                <p className="mt-3 text-[var(--muted)] text-[1.0625rem] leading-[1.7]">
                    {description}
                </p>
            )}
        </div>
    );
};
