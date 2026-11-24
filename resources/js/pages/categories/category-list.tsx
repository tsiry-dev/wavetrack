import { useEffect, useState } from 'react';
import { Deferred, Head, router } from '@inertiajs/react';
import { Plus, Search, Tags } from 'lucide-react';

import AppContainer from '@/components/app-container';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import SimplePagination from '@/components/ui/simple-pagination';
import HeadActions from '@/components/ui/head-actions';
import { useInertiaLoading } from '@/hooks/use-inertia-loading';

import CategoryItem from './components/CategoryItems';
import { Category } from './types/category';
import CategoryListSkeleton from './components/category-list-skeleton';

export default function CategoryList({
    categories,
    search,
}: {
    categories: any;
    search: string;
}) {
    const [query, setQuery] = useState(search ?? '');
    const isLoading = useInertiaLoading();

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (query === (search ?? '')) return;

            router.get(
                window.location.pathname,
                { search: query || undefined },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                    only: ['categories', 'search'],
                },
            );
        }, 300);

        return () => clearTimeout(timeout);
    }, [query, search]);

    return (
        <AppContainer>
            <Head title="Catégories" />

            {/* En-tête et recherche */}
            <HeadActions>
                <div className="relative w-full sm:max-w-sm">
                    <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Rechercher une catégorie..."
                        className="pl-9"
                    />
                </div>

                <Button>
                    <Plus className="size-4" />
                    Nouvelle catégorie
                </Button>
            </HeadActions>

            {/* Contenu : skeleton à l'arrivée sur la page et à chaque requête */}
            <Deferred data="categories" fallback={<CategoryListSkeleton />}>
                {isLoading ? (
                    <CategoryListSkeleton />
                ) : (
                    <>
                        {categories.data.length > 0 ? (
                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                                {categories.data.map((category: Category) => (
                                    <CategoryItem
                                        key={category.id}
                                        category={category}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
                                <div className="mb-3 rounded-full bg-muted p-3">
                                    <Tags className="size-6 text-muted-foreground" />
                                </div>

                                <h3 className="font-semibold">
                                    Aucune catégorie trouvée
                                </h3>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    Aucune catégorie ne correspond à "{search}".
                                </p>

                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="mt-4"
                                    onClick={() => setQuery('')}
                                >
                                    Réinitialiser la recherche
                                </Button>
                            </div>
                        )}

                        <SimplePagination pagination={categories} />
                    </>
                )}
            </Deferred>
        </AppContainer>
    );
}

CategoryList.layout = {
    breadcrumbs: [
        {
            title: 'Catégories',
            href: '',
        },
    ],
};