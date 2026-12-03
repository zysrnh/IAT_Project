import React, { useState } from 'react';
import { FaqItem } from '@/data/site';

interface AccordionProps {
    items: FaqItem[];
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    if (!items || items.length === 0) {
        return null;
    }

    const toggle = (index: number) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <div className="border-t border-[var(--line)]">
            {items.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                    <div key={index} className="border-b border-[var(--line)]">
                        <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => toggle(index)}
                            className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                        >
                            <span className="font-serif text-[1.25rem] font-semibold text-[var(--emerald)] leading-[1.35] group-hover:text-[var(--brass-text)] transition-colors duration-150">
                                {item.question}
                            </span>
                            <span
                                aria-hidden="true"
                                className="relative w-5 h-5 shrink-0 flex items-center justify-center text-[var(--emerald)]"
                            >
                                <span className="absolute w-4 h-[1.5px] bg-current" />
                                <span
                                    className={`absolute h-4 w-[1.5px] bg-current transition-transform duration-200 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                                        isOpen ? 'rotate-90 scale-y-0' : 'rotate-0 scale-y-100'
                                    }`}
                                />
                            </span>
                        </button>
                        <div
                            className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                            }`}
                        >
                            <div className="overflow-hidden">
                                <p className="pb-6 text-[var(--ink)] max-w-[68ch] leading-[1.7]">
                                    {item.answer}
                                </p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
