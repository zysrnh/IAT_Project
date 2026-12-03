import React from 'react';
import { Link } from '@inertiajs/react';

interface ButtonProps {
    variant?: 'primary' | 'secondary';
    href?: string;
    external?: boolean;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    onClick?: () => void;
    className?: string;
    children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    href,
    external = false,
    type = 'button',
    disabled = false,
    onClick,
    className = '',
    children,
}) => {
    const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
    const combinedClass = `${baseClass} ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'} ${className}`.trim();

    if (href) {
        if (external || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
            return (
                <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={combinedClass}
                >
                    {children}
                </a>
            );
        }

        return (
            <Link href={href} className={combinedClass}>
                {children}
            </Link>
        );
    }

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={combinedClass}
        >
            {children}
        </button>
    );
};
