import type { InertiaLinkProps } from '@inertiajs/react';
import { clsx } from 'clsx';
import type { ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function toUrl(url: NonNullable<InertiaLinkProps['href']>): string {
    return typeof url === 'string' ? url : url.url;
}


type DateFormatOptions = {
    dateStyle?: "full" | "long" | "medium" | "short";
    includeTime?: boolean;
};

export function formatDate(
    date: string | Date | null | undefined,
    options: DateFormatOptions = {}
): string {
    if (!date) return "-";

    const parsedDate = date instanceof Date ? date : new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "-";

    const { dateStyle = "long", includeTime = false } = options;

    return new Intl.DateTimeFormat("fr-FR", {
        dateStyle,
        ...(includeTime && {
            timeStyle: "short",
        }),
    }).format(parsedDate);
}


export const formatMonth = (date: Date) =>
    date.toLocaleDateString("fr-FR", {
        month: "long",
        year: "numeric",
    });