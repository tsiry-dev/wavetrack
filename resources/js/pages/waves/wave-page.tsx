
import { useEffect, useRef, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Plus, Search, Waves } from 'lucide-react';

import AppContainer from '@/components/app-container';
import HeadActions from '@/components/ui/head-actions';
import Pagination from '@/components/ui/pagination';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

import WaveItem from './components/wave-item';
import { Wave, WaveStatus } from './types/wave';
import WaveListSkeleton from './components/wave-list-skeleton';
import Modal from '@/components/ui/modal';
import WaveCreate from './components/wave-create';

// --------------------------------------------------
// TYPES
// --------------------------------------------------


export type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type WavePagination = {
    data: Wave[];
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
};

type WaveListProps = {
    waves: WavePagination;
    waveYears: number[];
    filters: {
        search?: string | null;
        status?: string | null;
        month?: string | null;
        year?: string | null;
    };
    categories: any;
};

// --------------------------------------------------
// CONSTANTS
// --------------------------------------------------

const months = [
    { value: '01', label: 'Janvier' },
    { value: '02', label: 'Février' },
    { value: '03', label: 'Mars' },
    { value: '04', label: 'Avril' },
    { value: '05', label: 'Mai' },
    { value: '06', label: 'Juin' },
    { value: '07', label: 'Juillet' },
    { value: '08', label: 'Août' },
    { value: '09', label: 'Septembre' },
    { value: '10', label: 'Octobre' },
    { value: '11', label: 'Novembre' },
    { value: '12', label: 'Décembre' },
];

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export default function WaveList({
    waves,
    waveYears,
    filters,
    categories
}: WaveListProps) {
    
    // Filtres
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(
        filters.status ?? WaveStatus.EN_COURS,
    );
    const [month, setMonth] = useState(filters.month ?? 'all');
    const [year, setYear] = useState(filters.year ?? 'all');

    // Évite une requête lors du premier rendu
    const initialRender = useRef(true);
    const [isLoading, setIsLoading] = useState(false);

    // --------------------------------------------------
    // FILTRAGE
    // --------------------------------------------------

    console.log(waves);
    

    useEffect(() => {
        if (initialRender.current) {
            initialRender.current = false;
            return;
        }

        const timeout = window.setTimeout(() => {
            router.get(
                window.location.pathname,
                {
                    search: search.trim() || undefined,
                    status: status !== 'all' ? status : undefined,
                    month: month !== 'all' ? month : undefined,
                    year: year !== 'all' ? year : undefined,
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                    only: ['waves', 'filters', 'waveYears'],
                    onStart: () => setIsLoading(true),
                    onFinish: () => setIsLoading(false),
                },
            );
        }, 300);

        return () => window.clearTimeout(timeout);
    }, [search, status, month, year]);

    // --------------------------------------------------
    // RESET FILTERS
    // --------------------------------------------------

    function resetFilters() {
        setSearch('');
        setStatus('all');
        setMonth('all');
        setYear('all');
    }

    const hasFilters =
        search.trim() !== '' ||
        status !== 'all' ||
        month !== 'all' ||
        year !== 'all';

    // --------------------------------------------------
    // RENDER
    // --------------------------------------------------

    return (
        <AppContainer>
            <Head title="Vagues" />

            {/* En-tête et filtres */}
            <HeadActions>
                <div className="flex flex-wrap items-center gap-3">

                    {/* Recherche */}
                    <div className="relative w-full sm:w-56">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                        <Input
                            placeholder="Rechercher une vague..."
                            className="pl-9"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* Mois */}
                    <Select
                        value={month}
                        onValueChange={setMonth}
                    >
                        <SelectTrigger className="w-full sm:w-36">
                            <SelectValue placeholder="Mois" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="all">
                                Tous les mois
                            </SelectItem>

                            {months.map((item) => (
                                <SelectItem
                                    key={item.value}
                                    value={item.value}
                                >
                                    {item.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {/* Année */}
                    <Select
                        value={year}
                        onValueChange={setYear}
                    >
                        <SelectTrigger className="w-full sm:w-32">
                            <SelectValue placeholder="Année" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="all">
                                Toutes les années
                            </SelectItem>

                            {waveYears.map((item) => (
                                <SelectItem
                                    key={item}
                                    value={String(item)}
                                >
                                    {item}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {/* Statut */}
                    <Select
                        value={status}
                        onValueChange={setStatus}
                    >
                        <SelectTrigger className="w-full sm:w-40">
                            <SelectValue placeholder="Statut" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="all">
                                Tous les statuts
                            </SelectItem>
                            <SelectItem value={WaveStatus.PLANIFIER}>
                                Planifiée
                            </SelectItem>
                            <SelectItem value={WaveStatus.EN_COURS}>
                                En cours
                            </SelectItem>
                            <SelectItem value={WaveStatus.TERMINER}>
                                Terminée
                            </SelectItem>
                        </SelectContent>
                    </Select>

                    {/* Réinitialisation */}
                    {hasFilters && (
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={resetFilters}
                        >
                            Réinitialiser
                        </Button>
                    )}
                </div>

                {/* Nouvelle vague */}
                <Modal
                    triggerLabel="Nouveau"
                    title="Ajouter une nouvelle vague"
                    description="Ajouter votre nouvelle vague"
                    size="2xl"
                    icon={<Plus size={16} />}
                >
                   <WaveCreate categories={categories}/>
                </Modal>
            </HeadActions>

            {/* Informations sur les résultats */}
            <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
                <span>
                    {waves.meta.total} vague(s) trouvée(s)
                </span>

                {waves.meta.total > 0 && (
                    <span>
                        {waves.meta.from}–{waves.meta.to} sur {waves.meta.total}
                    </span>
                )}
            </div>

            {isLoading ? (
                <WaveListSkeleton />
            ) : waves.data.length > 0 ? (
                <>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {waves.data.map((wave: Wave) => (
                            <WaveItem key={wave.id} wave={wave} />
                        ))}
                    </div>


                    {/* Pagination */}
                    <Pagination pagination={waves} />
                </>
            ) : (
                <div className="flex min-h-48 items-center justify-center rounded-lg border border-dashed">
                    <p className="text-sm text-muted-foreground">
                        Aucune vague trouvée.
                    </p>
                </div>
            )}

        </AppContainer>
    );
}

WaveList.layout = {
    breadcrumbs: [
        {
            title: 'Vagues',
            href: '',
        },
    ],
};
