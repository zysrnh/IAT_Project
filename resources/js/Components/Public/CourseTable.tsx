import React from 'react';
import { CourseItem } from '@/data/site';

interface CourseTableProps {
    courses: CourseItem[];
}

export const CourseTable: React.FC<CourseTableProps> = ({ courses }) => {
    if (!courses || courses.length === 0) {
        return null;
    }

    return (
        <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[480px]">
                <thead>
                    <tr className="border-b border-[var(--line)] text-[var(--muted)] text-[0.875rem] font-medium">
                        <th className="py-3 pr-6 w-32 font-medium">Kode</th>
                        <th className="py-3 pr-6 font-medium">Mata kuliah</th>
                        <th className="py-3 text-right w-20 font-medium">SKS</th>
                    </tr>
                </thead>
                <tbody className="text-[1.0625rem] text-[var(--ink)]">
                    {courses.map((course) => (
                        <tr key={course.code} className="border-b border-[var(--line)]">
                            <td className="py-4 pr-6 text-[var(--muted)] tabular-nums">{course.code}</td>
                            <td className="py-4 pr-6 font-medium text-[var(--ink)]">{course.name}</td>
                            <td className="py-4 text-right tabular-nums text-[var(--muted)]">{course.credits}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
