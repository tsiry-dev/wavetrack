
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginationProps {
    data: unknown[];

    links: {
        first: string | null;
        last: string | null;
        prev: string | null;
        next: string | null;
    };

    meta: {
        current_page: number;
        from: number | null;
        last_page: number;
        links: PaginationLink[];
        path: string;
        per_page: number;
        to: number | null;
        total: number;
    };
}

interface Props {
    pagination: PaginationProps;
}

export default function Pagination({ pagination }: Props) {
    const { links, meta } = pagination;

    const { current_page, last_page } = meta;

    if (last_page <= 1) {
        return (
            <div className="mt-6 flex justify-between">
                <p className="text-sm text-muted-foreground">
                    Affichage de {meta.from ?? 0} à {meta.to ?? 0} sur{' '}
                    {meta.total}
                </p>
            </div>
        );
    }

    // Pages numériques uniquement
    const visibleLinks = meta.links.filter((link) => {
        const page = Number(link.label);

        return (
            Number.isInteger(page) &&
            page >= 1 &&
            page <= last_page &&
            (
                page === 1 ||
                page === last_page ||
                Math.abs(page - current_page) <= 2
            )
        );
    });

    let previousPage = 0;

    return (
        <div className="absolute bottom-0 left-0 w-full border-t bg-background p-4">
            <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">

                {/* Informations */}
                <p className="text-sm text-muted-foreground">
                    Affichage de {meta.from ?? 0} à {meta.to ?? 0} sur{' '}
                    {meta.total}
                </p>

                {/* Navigation */}
                <nav
                    className="flex items-center gap-1"
                    aria-label="Pagination"
                >

                    {/* Précédent */}
                    <Link
                        href={links.prev ?? '#'}
                        preserveState
                        preserveScroll
                        className={`flex size-9 items-center justify-center rounded-md border ${
                            !links.prev
                                ? 'pointer-events-none opacity-40'
                                : 'hover:bg-accent'
                        }`}
                        aria-label="Page précédente"
                        aria-disabled={!links.prev}
                        tabIndex={!links.prev ? -1 : undefined}
                    >
                        <ChevronLeft className="size-4" />
                    </Link>

                    {/* Numéros de pages */}
                    {visibleLinks.map((link) => {
                        const page = Number(link.label);

                        const showEllipsis = page - previousPage > 1;

                        previousPage = page;

                        return (
                            <div
                                key={page}
                                className="flex items-center gap-1"
                            >
                                {showEllipsis && (
                                    <span className="px-1 text-muted-foreground">
                                        ...
                                    </span>
                                )}

                                <Link
                                    href={link.url ?? '#'}
                                    preserveState
                                    preserveScroll
                                    aria-current={
                                        link.active ? 'page' : undefined
                                    }
                                    aria-disabled={!link.url}
                                    className={`flex size-9 items-center justify-center rounded-md border text-sm ${
                                        link.active
                                            ? 'bg-primary text-primary-foreground'
                                            : 'hover:bg-accent'
                                    } ${
                                        !link.url
                                            ? 'pointer-events-none opacity-40'
                                            : ''
                                    }`}
                                >
                                    {page}
                                </Link>
                            </div>
                        );
                    })}

                    {/* Suivant */}
                    <Link
                        href={links.next ?? '#'}
                        preserveState
                        preserveScroll
                        className={`flex size-9 items-center justify-center rounded-md border ${
                            !links.next
                                ? 'pointer-events-none opacity-40'
                                : 'hover:bg-accent'
                        }`}
                        aria-label="Page suivante"
                        aria-disabled={!links.next}
                        tabIndex={!links.next ? -1 : undefined}
                    >
                        <ChevronRight className="size-4" />
                    </Link>

                </nav>
            </div>
        </div>
    );
}
