
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { Button } from '@/components/ui/button';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginationProps {
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    links: PaginationLink[];
}

interface Props {
    pagination: PaginationProps;
}

export default function SimplePagination({ pagination }: Props) {
    const {
        current_page,
        last_page,
        from,
        to,
        total,
        links,
    } = pagination;

    if (last_page <= 1) {
        return null;
    }

    return (
        <div className='absolute bottom-0 left-0 w-full border-t bg-background p-4'>
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                <p className="text-sm text-muted-foreground">
                    Affichage de <span className="font-medium">{from ?? 0}</span> à{' '}
                    <span className="font-medium">{to ?? 0}</span> sur{' '}
                    <span className="font-medium">{total}</span> résultats
                </p>

                <nav className="flex items-center gap-1">
                    {links.map((link, index) => {
                        if (link.label.includes('Previous')) {
                            return (
                                <Button
                                    key={index}
                                    variant="outline"
                                    size="icon"
                                    disabled={!link.url}
                                    asChild={!!link.url}
                                >
                                    {link.url ? (
                                        <Link href={link.url} preserveScroll>
                                            <ChevronLeft className="size-4" />
                                        </Link>
                                    ) : (
                                        <span>
                                            <ChevronLeft className="size-4" />
                                        </span>
                                    )}
                                </Button>
                            );
                        }

                        if (link.label.includes('Next')) {
                            return (
                                <Button
                                    key={index}
                                    variant="outline"
                                    size="icon"
                                    disabled={!link.url}
                                    asChild={!!link.url}
                                >
                                    {link.url ? (
                                        <Link href={link.url} preserveScroll>
                                            <ChevronRight className="size-4" />
                                        </Link>
                                    ) : (
                                        <span>
                                            <ChevronRight className="size-4" />
                                        </span>
                                    )}
                                </Button>
                            );
                        }

                        if (link.label === '...') {
                            return (
                                <span
                                    key={index}
                                    className="px-2 text-muted-foreground"
                                >
                                    ...
                                </span>
                            );
                        }

                        return (
                            <Button
                                key={index}
                                variant={link.active ? 'default' : 'outline'}
                                size="icon"
                                asChild={!!link.url}
                                disabled={!link.url}
                            >
                                {link.url ? (
                                    <Link
                                        href={link.url}
                                        preserveScroll
                                        aria-current={link.active ? 'page' : undefined}
                                    >
                                        {link.label}
                                    </Link>
                                ) : (
                                    <span>{link.label}</span>
                                )}
                            </Button>
                        );
                    })}
                </nav>
            </div>
        </div>
    );
}
