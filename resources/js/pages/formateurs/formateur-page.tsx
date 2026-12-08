import AppContainer from '@/components/app-container';
import Modal from '@/components/ui/modal';
import { Mail, Search } from 'lucide-react';
import { router } from '@inertiajs/react';


import FormateurSendInvitationForm from './components/formateur-send-invitation-form';
import FormateurList from './components/formateur-list';
import { Formateur, FormateurWithPagination } from './types/formateur';
import Pagination from '@/components/ui/pagination';
import SimplePagination from '@/components/ui/simple-pagination';
import { useEffect, useState } from 'react';

interface Props {
    formateurs: FormateurWithPagination;
    filters: {
        search: string;
    };
}

export default function FormateurPage({ formateurs, filters }: Props) {
    
    const [search, setSearch] = useState(filters.search);

    useEffect(() => {
        setSearch(filters.search);
    }, [filters.search]);

    useEffect(() => {
        if (search === filters.search) return;

        const timeout = setTimeout(() => {
            router.get(
                window.location.pathname,
                { search },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                },
            );
        }, 400);

        return () => clearTimeout(timeout);
    }, [search, filters.search]);
    

    return (
        <AppContainer>
            <div className="mb-6 flex items-center justify-between">
            {/* Recherche */}
            <div className="relative max-w-sm">
                <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />

                <input
                    type="search"
                    placeholder="Rechercher un formateur..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="h-10 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm outline-none focus:border-primary"
                />
            </div>

                <Modal
                    triggerLabel="Inviter un nouveau formateur"
                    title="Ajouter un nouveau formateur"
                    description="Créer un nouveau formateur"
                    size="lg"
                    icon={<Mail />}
                >
                    <FormateurSendInvitationForm />
                </Modal>
            </div>

            <FormateurList formateurs={formateurs} />
        </AppContainer>
    );
}

FormateurPage.layout = {
    breadcrumbs: [
        {
            title: 'Formateurs',
            href: '',
        },
    ],
};