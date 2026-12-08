
import { Formateur } from '../types/formateur';
import {
    UserRound,
    Mail,
    Phone,
    CalendarDays,
    ShieldCheck,
} from 'lucide-react';

interface FormateurDetailProps {
    formateur: Formateur;
}

export default function FormateurDetail({
    formateur,
}: FormateurDetailProps) {
    const fullName = `${formateur.firstname} ${formateur.lastname}`;

    const initials = `${formateur.firstname.charAt(0)}${formateur.lastname.charAt(0)}`.toUpperCase();

    const createdAt = new Intl.DateTimeFormat('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    }).format(
        new Date(
            formateur.created_at.split('/').reverse().join('-') + 'T00:00:00'
        )
    );

    return (
        <div className="space-y-6">

            {/* Profile */}
            <div className="flex flex-col items-center rounded-xl border bg-card p-6 text-center sm:flex-row sm:text-left">
                <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                    {initials}
                </div>

                <div className="mt-4 sm:ml-5 sm:mt-0">
                    <h2 className="text-xl font-semibold">
                        {fullName}
                    </h2>

                    <p className="mt-1 text-sm text-muted-foreground">
                        {formateur.email}
                    </p>

                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-600">
                        <ShieldCheck className="size-3.5" />
                        Formateur
                    </div>
                </div>
            </div>

            {/* Personal Information */}
            <div className="rounded-xl border bg-card p-5">
                <div className="mb-5 flex items-center gap-2">
                    <UserRound className="size-5 text-primary" />
                    <h3 className="font-semibold">
                        Informations personnelles
                    </h3>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                    <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">
                            Prénom
                        </p>
                        <p className="font-medium">
                            {formateur.firstname}
                        </p>
                    </div>

                    <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">
                            Nom
                        </p>
                        <p className="font-medium">
                            {formateur.lastname}
                        </p>
                    </div>

                    <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">
                            Adresse e-mail
                        </p>
                        <div className="flex items-center gap-2">
                            <Mail className="size-4 text-muted-foreground" />
                            <p className="font-medium break-all">
                                {formateur.email}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">
                            Téléphone
                        </p>
                        <div className="flex items-center gap-2">
                            <Phone className="size-4 text-muted-foreground" />
                            <p className="font-medium">
                                {formateur.phone || 'Non renseigné'}
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            {/* Account Information */}
            <div className="rounded-xl border bg-card p-5">
                <div className="mb-5 flex items-center gap-2">
                    <CalendarDays className="size-5 text-primary" />
                    <h3 className="font-semibold">
                        Informations du compte
                    </h3>
                </div>

                <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">
                        Date d'inscription
                    </p>
                    <p className="font-medium">
                        {createdAt}
                    </p>
                </div>
            </div>

        </div>
    );
}
