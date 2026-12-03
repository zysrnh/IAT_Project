import React, { useEffect, useRef, useState } from 'react';

export interface TabItem {
    id: string;
    label: string;
    content: React.ReactNode;
}

interface TabsProps {
    items: TabItem[];
    initialId?: string;
}

export const Tabs: React.FC<TabsProps> = ({ items, initialId }) => {
    const [activeId, setActiveId] = useState<string>(initialId || items[0]?.id || '');
    const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number }>({
        left: 0,
        width: 0,
    });
    const listRef = useRef<HTMLDivElement | null>(null);
    const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

    useEffect(() => {
        const activeBtn = btnRefs.current[activeId];
        const listEl = listRef.current;
        if (activeBtn && listEl) {
            setIndicatorStyle({
                left: activeBtn.offsetLeft,
                width: activeBtn.offsetWidth,
            });
        }
    }, [activeId, items]);

    if (!items || items.length === 0) {
        return null;
    }

    const activeItem = items.find((item) => item.id === activeId) ?? items[0];

    return (
        <div>
            <div className="overflow-x-auto border-b border-[var(--line)]">
                <div
                    ref={listRef}
                    role="tablist"
                    className="relative inline-flex min-w-full gap-8"
                >
                    {items.map((item) => {
                        const isActive = item.id === activeItem.id;
                        return (
                            <button
                                key={item.id}
                                ref={(el) => {
                                    btnRefs.current[item.id] = el;
                                }}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveId(item.id)}
                                className={`py-3 text-[1rem] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                                    isActive
                                        ? 'text-[var(--emerald)]'
                                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                                }`}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                    <span
                        aria-hidden="true"
                        className="absolute bottom-0 h-[2px] bg-[var(--brass)] transition-all duration-200 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
                        style={{
                            left: `${indicatorStyle.left}px`,
                            width: `${indicatorStyle.width}px`,
                        }}
                    />
                </div>
            </div>

            <div key={activeItem.id} role="tabpanel" className="pt-8 tab-panel-fade">
                {activeItem.content}
            </div>
        </div>
    );
};
