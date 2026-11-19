import { Calendar, GraduationCap, Pencil, Trash2, Users } from "lucide-react";
import { Wave, WaveStatus, WaveStatusType } from "../types/wave";
import { Badge } from '@/components/ui/badge';
import { cn } from "@/lib/utils";
import CardPrimary from "@/components/ui/card-primary";
import { Button } from "@/components/ui/button";


const STATUS = {
    planifier: {
        label: 'Planifiée',
        className: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    },
    en_cours: {
        label: 'En cours',
        className: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    },
    terminer: {
        label: 'Terminée',
        className: 'bg-muted text-muted-foreground',
    },
} satisfies Record<WaveStatusType, { label: string; className: string }>;


export default function WaveItem({ wave }: { wave: Wave }) {
    const status = STATUS[wave.status];

    const formattedTitle = wave.title.replace(
        /(\d{2})\/(\d{2})\/(\d{4})$/,
        (_, day, month, year) => {
            const date = new Date(
                Number(year),
                Number(month) - 1,
                Number(day),
            );

            return new Intl.DateTimeFormat('fr-FR', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
            }).format(date);
        },
    );


    return (
        <CardPrimary>
            <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold leading-tight hover:cursor-pointer hover:text-blue-800">
                    {formattedTitle}
                </h3>
                <Badge variant="secondary" className={cn('shrink-0', status.className)}>
                    {status.label}
                </Badge>
            </div>

            {/* <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="size-4 shrink-0" />
                <span>
                    {wave.startDate} → {wave.endDate}
                </span>
            </div> */}

            <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-muted-foreground">
                        <Users className="size-4" />
                        Étudiants
                    </span>
                    <span className="font-medium">
                        15
                    </span>
                </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t pt-3">
                <Button variant="outline" size="sm">
                    <Pencil className="size-4" />
                    Modifier
                </Button>

                <Button variant="outline" size="sm">
                    <Trash2 className="size-4 text-destructive" />
                    Supprimer
                </Button>
            </div>
        </CardPrimary>
    );
}
