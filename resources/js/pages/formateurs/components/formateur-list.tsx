
import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import { Mail, Phone, UserRound, Search } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import CardPrimary from '@/components/ui/card-primary';
import { Formateur, FormateurWithPagination } from '../types/formateur';
import Pagination from '@/components/ui/pagination';
import FormateurItem from './formateur-item';

interface FormateurListProps {
    formateurs: FormateurWithPagination;
}

export default function FormateurList({
    formateurs,
}: FormateurListProps) {
    

    return (
        <div className="space-y-4">

            {/* Liste */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {formateurs.data.map((formateur: Formateur) => (
                    <FormateurItem key={formateur.id} formateur={formateur}/>
                ))}

                {formateurs.data.length === 0 && (
                    <div className="col-span-full rounded-lg border border-dashed p-10 text-center">
                        <UserRound className="mx-auto mb-3 size-8 text-muted-foreground" />

                        <p className="font-medium">Aucun formateur trouvé</p>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Essayez avec un autre terme de recherche.
                        </p>
                    </div>
                )}
            </div>

            <Pagination pagination={formateurs} />
            
        </div>
    );
}
